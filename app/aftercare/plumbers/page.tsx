"use client";

import Link from "next/link";

export default function PlumbersPage() {
  const plumbers = [
    { id: 1, name: "Murcia Plumbing", specialty: "Emergency Repairs", region: "Murcia" },
    { id: 2, name: "Alicante Pipeworks", specialty: "Installations", region: "Alicante" },
    { id: 3, name: "Valencia Flow", specialty: "Commercial Plumbing", region: "Valencia" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Plumbers</h1>
      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Professional plumbers for repairs, installations and commercial work.
      </p>

      {plumbers.map((p) => (
        <div key={p.id} style={card}>
          <h3>{p.name}</h3>
          <p>{p.specialty}</p>
          <p>{p.region}</p>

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
