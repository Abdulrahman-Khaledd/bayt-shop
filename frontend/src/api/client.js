const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://bayt.onlinewebshop.net";
const CART_SESSION_KEY = "bayt_shop_cart_session_id";

function getAuthToken() {
  return localStorage.getItem("token") || localStorage.getItem("authToken") || "";
}

function getCartSessionId() {
  const existing = localStorage.getItem(CART_SESSION_KEY);
  if (existing) {
    return existing;
  }

  const generated =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `cart_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  localStorage.setItem(CART_SESSION_KEY, generated);
  return generated;
}

async function request(path, options = {}) {
  const token = getAuthToken();
  const cartSessionId = getCartSessionId();
  const isAdminRequest = path.startsWith("/api/admin");
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(isAdminRequest ? {} : { "X-Cart-Id": cartSessionId }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || payload.error || "Request failed");
  }
  return payload;
}

export const api = {
  getProducts: () => request("/api/products"),
  getProduct: (id) => request(`/api/products/${id}`),
  getCart: () => request("/api/cart"),
  addCartItem: (item) =>
    request("/api/cart/add", {
      method: "POST",
      body: JSON.stringify(item),
    }),
  updateCartItem: (id, quantity) =>
    request("/api/cart/update", {
      method: "POST",
      body: JSON.stringify({ id, quantity }),
    }),
  removeCartItem: (id) =>
    request("/api/cart/remove", {
      method: "POST",
      body: JSON.stringify({ id }),
    }),
  checkout: (data) =>
    request("/api/checkout", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  submitContact: (data) =>
    request("/api/contact", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  adminLogin: (email, password) =>
    request("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  adminLogout: () =>
    request("/api/admin/logout", {
      method: "POST",
    }),
  adminMe: () => request("/api/admin/me"),
  adminAnalytics: () => request("/api/admin/analytics"),
  adminProducts: () => request("/api/admin/products"),
  adminCreateProduct: (data) =>
    request("/api/admin/products", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  adminUpdateProduct: (id, data) =>
    request(`/api/admin/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  adminDeleteProduct: (id) =>
    request(`/api/admin/products/${id}`, {
      method: "DELETE",
    }),
  adminOrders: () => request("/api/admin/orders"),
  adminUpdateOrderStatus: (id, status) =>
    request(`/api/admin/orders/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  adminMessages: () => request("/api/admin/messages"),
  adminUpdateMessageStatus: (id, status) =>
    request(`/api/admin/messages/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};
