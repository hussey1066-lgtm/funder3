"use client";

import Link from "next/link";

export default function ElectricityPage() {
  const companies = [
    { id: 1, name: "Iberdrola", specialty: "Residential & Commercial Supply", region: "Spain" },
    { id: 2, name: "Endesa", specialty: "Energy Services", region: "Spain" },
    { id: 3, name: "Naturgy", specialty: "Electricity & Gas", region: "Spain" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Electricity Providers</h1>
      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Electricity companies for residential and commercial supply.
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
