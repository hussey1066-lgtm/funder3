"use client";

import Link from "next/link";

export default function BuildersPage() {
  const builders = [
    { id: 1, name: "Murcia Build Co.", specialty: "Renovations", region: "Murcia" },
    { id: 2, name: "Alicante Construction", specialty: "Extensions", region: "Alicante" },
    { id: 3, name: "Valencia Structural", specialty: "Structural Work", region: "Valencia" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Builders</h1>
      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Professional builders for renovations, extensions and structural work.
      </p>

      {builders.map((b) => (
        <div key={b.id} style={card}>
          <h3>{b.name}</h3>
          <p>{b.specialty}</p>
          <p>{b.region}</p>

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
