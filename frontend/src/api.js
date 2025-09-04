const API_BASE = "http://127.0.0.1:8000";

// LOGIN
export async function login(username, password) {
  const formData = new URLSearchParams();
  formData.append("username", username);
  formData.append("password", password);

  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: formData,
  });

  return res.json();
}

// GET PRODUCTS (with JWT token)
export async function getProducts(token) {
  const res = await fetch(`${API_BASE}/products/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

// CREATE ORDER
export async function createOrder(token, clientId, items) {
  const res = await fetch(`${API_BASE}/orders/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ client_id: clientId, items }),
  });
  return res.json();
}
