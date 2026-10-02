"use client";

import Link from "next/link";

export default function PropertyHub() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        Property Services
      </h1>

      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Choose your property category to continue.
      </p>

      {/* RESIDENTIAL */}
      <div style={{ marginBottom: "40px" }}>
        <h2 style={{ fontSize: "26px", marginBottom: "10px" }}>
          Residential Property
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <Link href="/property/residential/buy">
            <button style={btn}>Buy a residential property</button>
          </Link>

          <Link href="/property/residential/sell">
            <button style={btn}>List (sell) a residential property</button>
          </Link>

          <Link href="/property/residential/rent">
            <button style={btn}>Rent a residential property</button>
          </Link>

          <Link href="/public-pages/aftercare">
            <button style={btn}>Maintain a residential property</button>
          </Link>
        </div>
      </div>

      {/* COMMERCIAL */}
      <div>
        <h2 style={{ fontSize: "26px", marginBottom: "10px" }}>
          Commercial Property
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <Link href="/property/commercial/buy">
            <button style={btn}>Buy a commercial property</button>
          </Link>

          <Link href="/property/commercial/sell">
            <button style={btn}>List (sell) a commercial property</button>
          </Link>

          <Link href="/property/commercial/rent">
            <button style={btn}>Rent a commercial property</button>
          </Link>

          <Link href="/public-pages/aftercare">
            <button style={btn}>Maintain a commercial property</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

const btn = {
  padding: "14px 20px",
  fontSize: "16px",
  backgroundColor: "#0A3A6B",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};
