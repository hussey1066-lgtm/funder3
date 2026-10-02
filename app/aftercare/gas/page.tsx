"use client";

import Link from "next/link";

export default function GasPage() {
  const companies = [
    { id: 1, name: "Naturgy Gas", specialty: "Residential Gas Supply", region: "Spain" },
    { id: 2, name: "Repsol Gas", specialty: "Commercial Gas", region: "Spain" },
    { id: 3, name: "Cepsa Gas", specialty: "Industrial Gas", region: "Spain" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Gas Providers</h1>
      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Gas companies for residential, commercial and industrial supply.
      </p>

      {companies.map((c) => (
        <div key={c.id} style={card}>
          <h3>{c.name}</h3>
          <p>{c.specialty}</p>
          <p>{c.region}</p>

          <Link href="/buyer/onboarding/step-0">
            <button style={btn}>Request Service</button>
          </Link>
        </div>
      ))}

      <Link href="/aftercare/onboarding">
        <button style={btn2}>Become a Provider</button>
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
