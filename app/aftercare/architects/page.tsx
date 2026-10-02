"use client";

import Link from "next/link";

export default function ArchitectsPage() {
  const architects = [
    { id: 1, name: "Murcia Design Studio", specialty: "Residential Design", region: "Murcia" },
    { id: 2, name: "Alicante Architects", specialty: "Commercial Design", region: "Alicante" },
    { id: 3, name: "Valencia Creative", specialty: "Planning & Permits", region: "Valencia" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Architects</h1>
      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Professional architects for residential and commercial design.
      </p>

      {architects.map((a) => (
        <div key={a.id} style={card}>
          <h3>{a.name}</h3>
          <p>{a.specialty}</p>
          <p>{a.region}</p>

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
