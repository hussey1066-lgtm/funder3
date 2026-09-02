"use client";
"use client";
"use client";



import { useState } from "react";

export default function SellerStep5() {
  const [selected, setSelected] = useState<string>("standard");

  function next() {
    localStorage.setItem("listingPackage", selected);
    window.location.href = "/sell/onboarding/checkout";
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Choose Your Listing Package</h1>
      <p>Select how you want your listing to appear on the platform.</p>

      <div style={{ display: "flex", flexDirection: "column", gap: "25px", marginTop: "40px" }}>

        <div
          onClick={() => setSelected("standard")}
          style={{
            border: selected === "standard" ? "2px solid #000" : "1px solid #ccc",
            padding: "20px",
            cursor: "pointer"
          }}
        >
          <h2>Standard Listing</h2>
          <p>Basic visibility. Appears in search results.</p>
        </div>

        <div
          onClick={() => setSelected("featured")}
          style={{
            border: selected === "featured" ? "2px solid #000" : "1px solid #ccc",
            padding: "20px",
            cursor: "pointer"
          }}
        >
          <h2>Featured Listing</h2>
          <p>Boosted visibility. Appears above standard listings.</p>
        </div>

        <div
          onClick={() => setSelected("premium")}
          style={{
            border: selected === "premium" ? "2px solid #000" : "1px solid #ccc",
            padding: "20px",
            cursor: "pointer"
          }}
        >
          <h2>Premium Boost</h2>
          <p>Maximum exposure. Highlighted and promoted across the platform.</p>
        </div>

      </div>

      <button
        onClick={next}
        style={{ marginTop: "40px", padding: "12px 20px" }}
      >
        Continue to Checkout
      </button>
    </div>
  );
}
