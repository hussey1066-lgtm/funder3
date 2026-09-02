const API_URL = "http://localhost:4000";

export async function refreshToken() {
  const refresh = document.cookie
    .split("; ")
    .find((row) => row.startsWith("refresh="))
    ?.split("=")[1];

  if (!refresh) throw new Error("No refresh token");

  const res = await fetch(`${API_URL}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to refresh token");

  // Update cookies
  document.cookie = `token=${data.token}; path=/`;
  document.cookie = `refresh=${data.refresh}; path=/`;
  document.cookie = `role=${data.role}; path=/`;

  return data;
}
