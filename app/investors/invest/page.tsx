"use client";

import Link from "next/link";

export default function InvestorsWantToInvest() {
  const opportunities = [
    { id: 1, title: "AI Automation Startup", region: "Europe", funding: "€250k" },
    { id: 2, title: "Eco Food Brand", region: "UK", funding: "€500k" },
    { id: 3, title: "Solar Energy Project", region: "Spain", funding: "€1.2M" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        Investment Opportunities
      </h1>

      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Browse businesses and projects seeking investment.
      </p>

      {opportunities.map((o) => (
        <div key={o.id} style={card}>
          <h3>{o.title}</h3>
          <p>{o.region}</p>
          <p>Funding Required: {o.funding}</p>

          <Link href="/buyer/onboarding/step-0">
            <button style={btn}>Need More Info</button>
          </Link>
        </div>
      ))}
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
