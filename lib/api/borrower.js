const API_URL = "http://localhost:4000";

/* ============================
   FETCH (GET)
============================ */

export async function fetchBorrowerProfile(token) {
  const res = await fetch(`${API_URL}/borrower/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load profile");
  return data;
}

export async function fetchBorrowerApplications(token) {
  const res = await fetch(`${API_URL}/borrower/applications`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load applications");
  return data;
}

export async function fetchBorrowerApplicationById(token, id) {
  const res = await fetch(`${API_URL}/borrower/applications/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load application");
  return data;
}

export async function fetchBorrowerPayments(token) {
  const res = await fetch(`${API_URL}/borrower/payments`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load payments");
  return data;
}

export async function fetchBorrowerIntelligence(token) {
  const res = await fetch(`${API_URL}/borrower/intelligence`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load intelligence");
  return data;
}

/* ============================
   UPDATE (PUT)
============================ */

export async function updateBorrowerProfile(token, payload) {
  const res = await fetch(`${API_URL}/borrower/profile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update profile");
  return data;
}
