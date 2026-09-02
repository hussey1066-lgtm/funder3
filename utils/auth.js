// frontend/utils/auth.js
export function saveTokens(token, refresh, role, userId) {
  if (typeof window === "undefined") return;
  localStorage.setItem("token", token);
  localStorage.setItem("refresh", refresh);
  localStorage.setItem("role", role);
  localStorage.setItem("userId", String(userId));
}

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export function getRefresh() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("refresh");
}

export function getRole() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("role");
}

export function getUserId() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("userId");
}

export function isAuthenticated() {
  return !!getToken();
}

export function logout() {
  if (typeof window === "undefined") return;
  localStorage.clear();
  window.location.href = "/login";
}
