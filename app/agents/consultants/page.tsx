"use client";

import Link from "next/link";

export default function ConsultantsPage() {
  const consultants = [
    { id: 1, name: "Victor Ramos", specialty: "Business Strategy", region: "Murcia" },
    { id: 2, name: "Hannah Lee", specialty: "Growth Planning", region: "Alicante" },
    { id: 3, name: "Oliver Grant", specialty: "Operations Advisory", region: "Valencia" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Consultants</h1>
      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Professional consultants ready to help your business grow.
      </p>

      {consultants.map((c) => (
        <div key={c.id} style={card}>
          <h3>{c.name}</h3>
          <p>{c.specialty}</p>
          <p>{c.region}</p>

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
