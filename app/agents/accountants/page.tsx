"use client";

import Link from "next/link";

export default function AccountantsPage() {
  const accountants = [
    { id: 1, name: "Maria Gomez", specialty: "Tax Filing", region: "Murcia" },
    { id: 2, name: "David Smith", specialty: "Financial Reporting", region: "Alicante" },
    { id: 3, name: "Laura Chen", specialty: "Bookkeeping", region: "Valencia" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Accountants</h1>
      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Professional accountants ready to support your business.
      </p>

      {accountants.map((a) => (
        <div key={a.id} style={card}>
          <h3>{a.name}</h3>
          <p>{a.specialty}</p>
          <p>{a.region}</p>

          <Link href="/buyer/onboarding/step-0">
            <button style={btn}>Need More Info</button>
          </Link>
        </div>
      ))}

      <Link href="/agents/onboarding">
        <button style={btn2}>Become an Agent</button>
      </Link>
    </div>
  );
}

const card = {
  padding: "20px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  marginBottom: "20px"
};

const btn = {
  padding: "12px 18px",
  backgroundColor: "#0A3A6B",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "16px"
};

const btn2 = {
  padding: "14px 20px",
  backgroundColor: "#0A3A6B",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "18px",
  marginTop: "30px"
};
