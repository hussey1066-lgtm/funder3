"use client";

import Link from "next/link";

export default function LawyersPage() {
  const lawyers = [
    { id: 1, name: "Ana Ruiz", specialty: "Contracts", region: "Murcia" },
    { id: 2, name: "James Porter", specialty: "Compliance", region: "Alicante" },
    { id: 3, name: "Sofia Marin", specialty: "Legal Advisory", region: "Valencia" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Lawyers</h1>
      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Legal professionals ready to assist your business.
      </p>

      {lawyers.map((l) => (
        <div key={l.id} style={card}>
          <h3>{l.name}</h3>
          <p>{l.specialty}</p>
          <p>{l.region}</p>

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
