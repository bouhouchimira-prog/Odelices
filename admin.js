const loginScreen = document.querySelector("#loginScreen");
const adminScreen = document.querySelector("#adminScreen");
const adminSessionBar = document.querySelector("#adminSessionBar");
const adminEmailLabel = document.querySelector("#adminEmail");
const adminLogoutButton = document.querySelector("#adminLogoutButton");
const loginError = document.querySelector("#loginError");
const configWarning = document.querySelector("#configWarning");
const googleSignInButton = document.querySelector("#googleSignInButton");

const adminProductsBody = document.querySelector("#adminProductsBody");
const adminSearch = document.querySelector("#adminSearch");
const adminCategoryFilter = document.querySelector("#adminCategoryFilter");
const addProductButton = document.querySelector("#addProductButton");

const productModal = document.querySelector("#productModal");
const productModalTitle = document.querySelector("#productModalTitle");
const productForm = document.querySelector("#productForm");
const productFormError = document.querySelector("#productFormError");
const productCancelButton = document.querySelector("#productCancelButton");

const productIdField = document.querySelector("#productId");
const productNameField = document.querySelector("#productName");
const productCategoryField = document.querySelector("#productCategory");
const productDescriptionField = document.querySelector("#productDescription");
const productPriceField = document.querySelector("#productPrice");
const productPriceLabelField = document.querySelector("#productPriceLabel");
const productImageField = document.querySelector("#productImage");
const productNonOrderableField = document.querySelector("#productNonOrderable");

let allProducts = [];

async function api(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    credentials: "same-origin"
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Erreur serveur.");
  return data;
}

function showAdminScreen(email) {
  loginScreen.hidden = true;
  adminScreen.hidden = false;
  adminSessionBar.hidden = false;
  adminEmailLabel.textContent = email;
  loadProducts();
}

function showLoginScreen() {
  loginScreen.hidden = false;
  adminScreen.hidden = true;
  adminSessionBar.hidden = true;
}

async function checkSession() {
  try {
    const data = await api("/api/admin/me");
    showAdminScreen(data.email);
  } catch {
    showLoginScreen();
  }
}

async function handleGoogleCredential(response) {
  loginError.hidden = true;
  try {
    const data = await api("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ credential: response.credential })
    });
    showAdminScreen(data.email);
  } catch (error) {
    loginError.textContent = error.message;
    loginError.hidden = false;
  }
}

async function initGoogleSignIn() {
  try {
    const config = await api("/api/admin/config");
    if (!config.clientId) {
      configWarning.hidden = false;
      return;
    }
    if (!window.google || !window.google.accounts) {
      setTimeout(initGoogleSignIn, 200);
      return;
    }
    window.google.accounts.id.initialize({
      client_id: config.clientId,
      callback: handleGoogleCredential
    });
    window.google.accounts.id.renderButton(googleSignInButton, { theme: "filled_black", size: "large", text: "signin_with" });
  } catch {
    configWarning.hidden = false;
  }
}

adminLogoutButton.addEventListener("click", async () => {
  await api("/api/admin/logout", { method: "POST" }).catch(() => {});
  showLoginScreen();
});

function statusBadge(product) {
  if (product.outOfStock) return '<span class="admin-status out">Rupture définitive</span>';
  if (product.soldOutToday) return '<span class="admin-status today">Épuisé aujourd\'hui</span>';
  return '<span class="admin-status ok">Disponible</span>';
}

function renderCategoryOptions() {
  const categories = [...new Set(allProducts.map((p) => p.category))].sort();
  adminCategoryFilter.innerHTML = '<option value="all">Toutes les catégories</option>' +
    categories.map((c) => `<option value="${c}">${c}</option>`).join("");
}

function renderProducts() {
  const search = adminSearch.value.trim().toLowerCase();
  const category = adminCategoryFilter.value;
  const filtered = allProducts.filter((p) => {
    const matchesSearch = !search || p.name.toLowerCase().includes(search) || p.id.toLowerCase().includes(search);
    const matchesCategory = category === "all" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  adminProductsBody.innerHTML = filtered.map((p) => `
    <tr data-id="${p.id}">
      <td><img src="${p.image}" alt=""></td>
      <td>${p.name}<br><small style="opacity:.6">${p.id}</small></td>
      <td>${p.category}</td>
      <td>${p.priceLabel || p.price + " €"}</td>
      <td>${statusBadge(p)}</td>
      <td>
        <div class="admin-row-actions">
          <button type="button" data-action="edit">Modifier</button>
          <button type="button" data-action="toggle-today" class="${p.soldOutToday ? "active" : ""}">${p.soldOutToday ? "Remettre en stock" : "Épuisé aujourd'hui"}</button>
          <button type="button" data-action="toggle-out" class="${p.outOfStock ? "active" : ""}">${p.outOfStock ? "Réactiver" : "Rupture définitive"}</button>
          <button type="button" data-action="delete" class="danger">Supprimer</button>
        </div>
      </td>
    </tr>
  `).join("");
}

async function loadProducts() {
  allProducts = await api("/api/admin/products");
  renderCategoryOptions();
  renderProducts();
}

adminSearch.addEventListener("input", renderProducts);
adminCategoryFilter.addEventListener("change", renderProducts);

function openProductModal(product = null) {
  productFormError.hidden = true;
  productForm.reset();
  if (product) {
    productModalTitle.textContent = "Modifier le produit";
    productIdField.value = product.id;
    productNameField.value = product.name;
    productCategoryField.value = product.category;
    productDescriptionField.value = product.description || "";
    productPriceField.value = product.price;
    productPriceLabelField.value = product.priceLabel || "";
    productImageField.value = product.image || "";
    productNonOrderableField.checked = !!product.nonOrderable;
  } else {
    productModalTitle.textContent = "Ajouter un produit";
    productIdField.value = "";
  }
  productModal.hidden = false;
}

function closeProductModal() {
  productModal.hidden = true;
}

addProductButton.addEventListener("click", () => openProductModal());
productCancelButton.addEventListener("click", closeProductModal);

adminProductsBody.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const row = button.closest("tr");
  const id = row.dataset.id;
  const product = allProducts.find((p) => p.id === id);
  const action = button.dataset.action;

  try {
    if (action === "edit") {
      openProductModal(product);
    } else if (action === "delete") {
      if (!confirm(`Supprimer "${product.name}" ?`)) return;
      await api(`/api/admin/products/${encodeURIComponent(id)}`, { method: "DELETE" });
      await loadProducts();
    } else if (action === "toggle-today") {
      await api(`/api/admin/products/${encodeURIComponent(id)}/stock`, {
        method: "PATCH",
        body: JSON.stringify({ soldOutToday: !product.soldOutToday })
      });
      await loadProducts();
    } else if (action === "toggle-out") {
      await api(`/api/admin/products/${encodeURIComponent(id)}/stock`, {
        method: "PATCH",
        body: JSON.stringify({ outOfStock: !product.outOfStock })
      });
      await loadProducts();
    }
  } catch (error) {
    alert(error.message);
  }
});

productForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  productFormError.hidden = true;

  const payload = {
    name: productNameField.value.trim(),
    category: productCategoryField.value.trim(),
    description: productDescriptionField.value.trim(),
    price: Number(productPriceField.value),
    priceLabel: productPriceLabelField.value.trim(),
    image: productImageField.value.trim(),
    nonOrderable: productNonOrderableField.checked
  };

  const id = productIdField.value;

  try {
    if (id) {
      await api(`/api/admin/products/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(payload) });
    } else {
      await api("/api/admin/products", { method: "POST", body: JSON.stringify(payload) });
    }
    closeProductModal();
    await loadProducts();
  } catch (error) {
    productFormError.textContent = error.message;
    productFormError.hidden = false;
  }
});

checkSession();
initGoogleSignIn();
