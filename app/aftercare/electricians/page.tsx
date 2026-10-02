"use client";

import Link from "next/link";

export default function ElectriciansPage() {
  const electricians = [
    { id: 1, name: "Bright Sparks", specialty: "Installations", region: "Murcia" },
    { id: 2, name: "Alicante Electrical", specialty: "Safety Certification", region: "Alicante" },
    { id: 3, name: "Volt Masters", specialty: "Commercial Wiring", region: "Valencia" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Electricians</h1>
      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Certified electricians for installations, testing and safety checks.
      </p>

      {electricians.map((e) => (
        <div key={e.id} style={card}>
          <h3>{e.name}</h3>
          <p>{e.specialty}</p>
          <p>{e.region}</p>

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
