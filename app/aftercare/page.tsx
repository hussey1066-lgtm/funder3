"use client";

import Link from "next/link";

export default function AftercareHub() {
  const categories = [
    { name: "Builders", route: "/aftercare/builders" },
    { name: "Electricians", route: "/aftercare/electricians" },
    { name: "Plumbers", route: "/aftercare/plumbers" },
    { name: "Surveyors", route: "/aftercare/surveyors" },
    { name: "Architects", route: "/aftercare/architects" },

    { name: "Electricity Providers", route: "/aftercare/electricity" },
    { name: "Gas Providers", route: "/aftercare/gas" },
    { name: "Water Providers", route: "/aftercare/water" },
    { name: "Communications Companies", route: "/aftercare/communications" },
    { name: "Telephone Companies", route: "/aftercare/telephone" },
    { name: "Internet Providers", route: "/aftercare/internet" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        Aftercare Services
      </h1>

      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Choose a service category to continue.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {categories.map((c) => (
          <Link key={c.route} href={c.route}>
            <div style={card}>
              <h3>{c.name}</h3>
              <p>Click to view available providers</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

const card = {
  padding: "20px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  cursor: "pointer",
  backgroundColor: "#f9f9f9"
};
