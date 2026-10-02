"use client";

import Link from "next/link";

export default function BusinessesWantInvestment() {
  const investors = [
    { id: 1, title: "Angel Investor", region: "Spain", budget: "€100k - €300k" },
    { id: 2, title: "VC Fund", region: "Europe", budget: "€1M+" },
    { id: 3, title: "Private Equity Group", region: "UK", budget: "€500k - €2M" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        Investors Looking to Invest
      </h1>

      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Browse active investors and funding groups.
      </p>

      {investors.map((i) => (
        <div key={i.id} style={card}>
          <h3>{i.title}</h3>
          <p>{i.region}</p>
          <p>Investment Range: {i.budget}</p>
        </div>
      ))}

      <Link href="/advertisers/onboarding/step-0">
        <button
          style={{
            padding: "14px 20px",
            backgroundColor: "#0A3A6B",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
            marginTop: "20px"
          }}
        >
          Advertise Your Business / Project
        </button>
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
