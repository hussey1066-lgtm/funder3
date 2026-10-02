"use client";

import Link from "next/link";

export default function BrokersPage() {
  const brokers = [
    { id: 1, name: "John Carter", specialty: "Business Broker", region: "Murcia" },
    { id: 2, name: "Sarah Lopez", specialty: "Property Broker", region: "Alicante" },
    { id: 3, name: "Mark Jensen", specialty: "Deal Negotiator", region: "Valencia" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Brokers</h1>
      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Connect with trusted brokers for business or property deals.
      </p>

      {brokers.map((b) => (
        <div key={b.id} style={card}>
          <h3>{b.name}</h3>
          <p>{b.specialty}</p>
          <p>{b.region}</p>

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
