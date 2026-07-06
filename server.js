const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const querystring = require("querystring");
const db = require("./db");
const auth = require("./auth");

const root = __dirname;
const port = process.env.PORT || 4173;

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp"
};

function sendJson(response, status, payload) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        request.destroy();
        reject(new Error("Payload trop volumineux"));
      }
    });
    request.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
    request.on("error", reject);
  });
}

function createStripeCheckoutSession(payload, request) {
  return new Promise((resolve, reject) => {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecretKey) {
      resolve({
        status: 503,
        payload: {
          error: "Le paiement en ligne sécurisé n'est pas encore configuré. Ajoutez STRIPE_SECRET_KEY pour activer Stripe Checkout."
        }
      });
      return;
    }

    const order = payload.order || {};
    const items = Array.isArray(order.items) ? order.items : [];
    if (!items.length) {
      resolve({ status: 400, payload: { error: "Panier vide." } });
      return;
    }

    const host = request.headers.host || `localhost:${port}`;
    const protocol = host.includes("localhost") || host.includes("127.0.0.1") ? "http" : "https";
    const baseUrl = `${protocol}://${host}`;
    const form = {
      mode: "payment",
      success_url: `${baseUrl}/?payment=success#commande`,
      cancel_url: `${baseUrl}/?payment=cancel#commande`,
      client_reference_id: order.id || `CMD-${Date.now()}`,
      "metadata[customerName]": order.customerName || "",
      "metadata[customerPhone]": order.customerPhone || "",
      "metadata[pickupTime]": order.pickupTime || ""
    };

    items.forEach((item, index) => {
      form[`line_items[${index}][price_data][currency]`] = "eur";
      form[`line_items[${index}][price_data][product_data][name]`] = item.name || "Produit";
      form[`line_items[${index}][price_data][unit_amount]`] = Math.max(50, Math.round(Number(item.price || 0) * 100));
      form[`line_items[${index}][quantity]`] = Math.max(1, Number(item.quantity || 1));
    });

    const encoded = querystring.stringify(form);
    const stripeRequest = https.request({
      hostname: "api.stripe.com",
      path: "/v1/checkout/sessions",
      method: "POST",
      headers: {
        Authorization: `Bearer ${stripeSecretKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
        "Content-Length": Buffer.byteLength(encoded)
      }
    }, (stripeResponse) => {
      let data = "";
      stripeResponse.on("data", (chunk) => { data += chunk; });
      stripeResponse.on("end", () => {
        try {
          const parsed = JSON.parse(data);
          if (stripeResponse.statusCode >= 400) {
            resolve({ status: stripeResponse.statusCode, payload: { error: parsed.error?.message || "Erreur Stripe." } });
            return;
          }
          resolve({ status: 200, payload: { url: parsed.url } });
        } catch (error) {
          reject(error);
        }
      });
    });

    stripeRequest.on("error", reject);
    stripeRequest.write(encoded);
    stripeRequest.end();
  });
}

function requireAdmin(request, response) {
  const email = auth.getSessionEmail(request);
  if (!email || !auth.isAllowedAdmin(email)) {
    sendJson(response, 401, { error: "Authentification administrateur requise." });
    return null;
  }
  return email;
}

async function handleAdminApi(request, response, requestPath) {
  if (request.method === "GET" && requestPath === "/api/admin/config") {
    sendJson(response, 200, { clientId: auth.GOOGLE_CLIENT_ID });
    return true;
  }

  if (request.method === "POST" && requestPath === "/api/admin/login") {
    try {
      const payload = await readJsonBody(request);
      const email = await auth.verifyGoogleCredential(payload.credential);
      if (!auth.isAllowedAdmin(email)) {
        sendJson(response, 403, { error: "Ce compte n'est pas autorisé à administrer le site." });
        return true;
      }
      const token = auth.createSession(email);
      auth.setSessionCookie(response, token);
      sendJson(response, 200, { email });
    } catch (error) {
      sendJson(response, 401, { error: error.message || "Connexion impossible." });
    }
    return true;
  }

  if (request.method === "POST" && requestPath === "/api/admin/logout") {
    auth.clearSessionCookie(response);
    sendJson(response, 200, { ok: true });
    return true;
  }

  if (request.method === "GET" && requestPath === "/api/admin/me") {
    const email = auth.getSessionEmail(request);
    if (!email || !auth.isAllowedAdmin(email)) {
      sendJson(response, 401, { error: "Non connecté." });
      return true;
    }
    sendJson(response, 200, { email });
    return true;
  }

  if (requestPath === "/api/admin/products" && request.method === "GET") {
    if (!requireAdmin(request, response)) return true;
    sendJson(response, 200, db.listProducts());
    return true;
  }

  if (requestPath === "/api/admin/products" && request.method === "POST") {
    if (!requireAdmin(request, response)) return true;
    try {
      const payload = await readJsonBody(request);
      if (!payload.name || !payload.category) {
        sendJson(response, 400, { error: "Le nom et la catégorie sont requis." });
        return true;
      }
      const created = db.createProduct(payload);
      sendJson(response, 201, created);
    } catch (error) {
      sendJson(response, 500, { error: "Création impossible." });
    }
    return true;
  }

  const productMatch = requestPath.match(/^\/api\/admin\/products\/([^/]+)$/);
  if (productMatch && (request.method === "PUT" || request.method === "DELETE")) {
    if (!requireAdmin(request, response)) return true;
    const id = decodeURIComponent(productMatch[1]);
    if (request.method === "DELETE") {
      const deleted = db.deleteProduct(id);
      if (!deleted) {
        sendJson(response, 404, { error: "Produit introuvable." });
        return true;
      }
      sendJson(response, 200, { ok: true });
      return true;
    }
    try {
      const payload = await readJsonBody(request);
      const updated = db.updateProduct(id, payload);
      if (!updated) {
        sendJson(response, 404, { error: "Produit introuvable." });
        return true;
      }
      sendJson(response, 200, updated);
    } catch (error) {
      sendJson(response, 500, { error: "Mise à jour impossible." });
    }
    return true;
  }

  const stockMatch = requestPath.match(/^\/api\/admin\/products\/([^/]+)\/stock$/);
  if (stockMatch && request.method === "PATCH") {
    if (!requireAdmin(request, response)) return true;
    const id = decodeURIComponent(stockMatch[1]);
    try {
      const payload = await readJsonBody(request);
      const updated = db.updateProduct(id, payload);
      if (!updated) {
        sendJson(response, 404, { error: "Produit introuvable." });
        return true;
      }
      sendJson(response, 200, updated);
    } catch (error) {
      sendJson(response, 500, { error: "Mise à jour du stock impossible." });
    }
    return true;
  }

  return false;
}

const server = http.createServer(async (request, response) => {
  const requestPathOnly = request.url.split("?")[0];

  if (request.method === "POST" && requestPathOnly === "/api/create-checkout-session") {
    try {
      const payload = await readJsonBody(request);
      const result = await createStripeCheckoutSession(payload, request);
      sendJson(response, result.status, result.payload);
    } catch (error) {
      sendJson(response, 500, { error: "Impossible de créer le paiement sécurisé." });
    }
    return;
  }

  if (requestPathOnly === "/api/menu" && request.method === "GET") {
    sendJson(response, 200, db.listProducts());
    return;
  }

  if (requestPathOnly.startsWith("/api/admin/")) {
    const handled = await handleAdminApi(request, response, requestPathOnly);
    if (handled) return;
    sendJson(response, 404, { error: "Route inconnue." });
    return;
  }

  const requestPath = decodeURIComponent(request.url.split("?")[0]);
  const safePath = requestPath === "/" ? "index.html" : requestPath.replace(/^\/+/, "");
  const filePath = path.join(root, safePath);

  if (!filePath.startsWith(root)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    response.writeHead(200, {
      "Content-Type": types[path.extname(filePath)] || "application/octet-stream"
    });
    response.end(data);
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`O'delices est pret sur http://localhost:${port}`);
});