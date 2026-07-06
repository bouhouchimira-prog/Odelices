const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { OAuth2Client } = require("google-auth-library");

const configPath = path.join(__dirname, "data", "admin-config.json");

function loadConfig() {
  const defaults = { clientId: "" };
  if (!fs.existsSync(configPath)) {
    fs.writeFileSync(configPath, JSON.stringify(defaults, null, 2));
    return defaults;
  }
  try {
    return { ...defaults, ...JSON.parse(fs.readFileSync(configPath, "utf8")) };
  } catch {
    return defaults;
  }
}

const config = loadConfig();
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || config.clientId || "";

const ALLOWED_ADMIN_EMAILS = [
  "bouhouchimira@gmail.com",
  "samir22061982@gmail.com"
];

const oauthClient = new OAuth2Client(GOOGLE_CLIENT_ID);

const sessions = new Map();
const SESSION_COOKIE = "odelices_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function cleanupSessions() {
  const now = Date.now();
  for (const [token, session] of sessions) {
    if (session.expires < now) sessions.delete(token);
  }
}

function createSession(email) {
  cleanupSessions();
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, { email, expires: Date.now() + SESSION_TTL_MS });
  return token;
}

function destroySession(token) {
  sessions.delete(token);
}

function parseCookies(request) {
  const header = request.headers.cookie;
  const cookies = {};
  if (!header) return cookies;
  header.split(";").forEach((pair) => {
    const index = pair.indexOf("=");
    if (index === -1) return;
    const key = pair.slice(0, index).trim();
    const value = pair.slice(index + 1).trim();
    cookies[key] = decodeURIComponent(value);
  });
  return cookies;
}

function getSessionEmail(request) {
  const cookies = parseCookies(request);
  const token = cookies[SESSION_COOKIE];
  if (!token) return null;
  const session = sessions.get(token);
  if (!session || session.expires < Date.now()) {
    sessions.delete(token);
    return null;
  }
  return session.email;
}

function setSessionCookie(response, token) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  response.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}${secure}`
  );
}

function clearSessionCookie(response) {
  response.setHeader("Set-Cookie", `${SESSION_COOKIE}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0`);
}

async function verifyGoogleCredential(credential) {
  if (!GOOGLE_CLIENT_ID) {
    throw new Error("GOOGLE_CLIENT_ID n'est pas configuré côté serveur.");
  }
  const ticket = await oauthClient.verifyIdToken({
    idToken: credential,
    audience: GOOGLE_CLIENT_ID
  });
  const payload = ticket.getPayload();
  if (!payload || !payload.email || !payload.email_verified) {
    throw new Error("Email Google non vérifié.");
  }
  return payload.email.toLowerCase();
}

function isAllowedAdmin(email) {
  return !!email && ALLOWED_ADMIN_EMAILS.includes(email.toLowerCase());
}

module.exports = {
  GOOGLE_CLIENT_ID,
  ALLOWED_ADMIN_EMAILS,
  createSession,
  destroySession,
  getSessionEmail,
  setSessionCookie,
  clearSessionCookie,
  verifyGoogleCredential,
  isAllowedAdmin
};
