const API_URL = "http://localhost:4000";

/* ============================
   FETCH (GET)
============================ */

export async function fetchLenderProfile(token) {
  const res = await fetch(`${API_URL}/lender/profile`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load lender profile");
  return data;
}

export async function fetchLenderApplications(token) {
  const res = await fetch(`${API_URL}/lender/applications`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load applications");
  return data;
}

export async function fetchLenderApplicationById(token, id) {
  const res = await fetch(`${API_URL}/lender/applications/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load application");
  return data;
}

export async function fetchLenderBorrowers(token) {
  const res = await fetch(`${API_URL}/lender/borrowers`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load borrowers");
  return data;
}

export async function fetchLenderPayments(token) {
  const res = await fetch(`${API_URL}/lender/payments`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load payments");
  return data;
}

export async function fetchLenderPipeline(token) {
  const res = await fetch(`${API_URL}/lender/pipeline`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load pipeline");
  return data;
}

export async function fetchLenderIntelligence(token) {
  const res = await fetch(`${API_URL}/lender/intelligence`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load intelligence");
  return data;
}

/* ============================
   UPDATE (PUT)
============================ */

export async function updateLenderApplication(token, id, payload) {
  const res = await fetch(`${API_URL}/lender/applications/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update application");
  return data;
}

/* ============================
   ACTIONS (APPROVE / DECLINE)
============================ */

export async function approveLenderApplication(token, id) {
  const res = await fetch(`${API_URL}/lender/applications/${id}/approve`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to approve application");
  return data;
}

export async function declineLenderApplication(token, id, reason) {
  const res = await fetch(`${API_URL}/lender/applications/${id}/decline`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ reason })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to decline application");
  return data;
}
