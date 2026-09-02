// frontend/utils/api.js
import { getToken, getRefresh, saveTokens, logout } from "./auth";

export const API = "http://localhost:4000";

async function rawRequest(path, method = "GET", body, token) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });

  return res;
}

export async function request(path, method = "GET", body) {
  let token = getToken();
  let res = await rawRequest(path, method, body, token);

  if (res.status === 401) {
    const refresh = getRefresh();
    if (!refresh) {
      logout();
      return;
    }

    const refreshRes = await rawRequest("/auth/refresh", "POST", { refresh });
    const data = await refreshRes.json();

    if (!data.token) {
      logout();
      return;
    }

    saveTokens(data.token, data.refresh, data.role, data.userId);
    token = data.token;

    res = await rawRequest(path, method, body, token);
  }

  return res.json();
}
