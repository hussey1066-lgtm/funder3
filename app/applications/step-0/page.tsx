"use client";

import Link from "next/link";
import React from "react";

export default function LoanStep0Page() {
  return (
    <main style={{ padding: "40px", fontFamily: "system-ui" }}>
      <h1 style={{ marginBottom: "20px" }}>Choose Loan Type</h1>
      <p style={{ marginBottom: "30px" }}>
        Please select whether you’re applying for a Personal or Business loan:
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {/* Personal Loan */}
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "20px",
            background: "#f9f9f9",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ marginBottom: "10px" }}>Personal Loan</h2>
          <p style={{ marginBottom: "20px" }}>
            Apply as an individual for a personal loan.
          </p>
          <Link
            href="/applications/personal/step-1"
            style={{
              display: "inline-block",
              padding: "10px 16px",
              background: "#0070f3",
              color: "white",
              borderRadius: "6px",
              textDecoration: "none",
            }}
          >
            Continue to Personal Loan
          </Link>
        </div>

        {/* Business Loan */}
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "20px",
            background: "#f9f9f9",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ marginBottom: "10px" }}>Business Loan</h2>
          <p style={{ marginBottom: "20px" }}>
            Apply as a company or organization for a business loan.
          </p>
          <Link
            href="/applications/business/step-1"
            style={{
              display: "inline-block",
              padding: "10px 16px",
              background: "#0070f3",
              color: "white",
              borderRadius: "6px",
              textDecoration: "none",
            }}
          >
            Continue to Business Loan
          </Link>
        </div>
      </div>
    </main>
  );
}
