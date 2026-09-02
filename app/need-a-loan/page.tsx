"use client";

import Link from "next/link";

export default function NeedALoanPage() {
  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>Welcome to Funder Loan Services</h1>
      <p>
        Whether you’re an individual or a company, we provide clear, secure, and fast loan options.
        Choose the path that suits your needs below to begin your application journey.
      </p>

      <div style={{ marginTop: "30px" }}>
        <Link
          href="/need-a-personal-loan/step1"
          style={{
            display: "block",
            padding: "15px",
            marginBottom: "15px",
            background: "#0070f3",
            color: "#fff",
            textAlign: "center",
            borderRadius: "6px",
            textDecoration: "none",
          }}
        >
          Need a Personal Loan
        </Link>

        <Link
          href="/need-a-business-loan/step1"
          style={{
            display: "block",
            padding: "15px",
            background: "#0070f3",
            color: "#fff",
            textAlign: "center",
            borderRadius: "6px",
            textDecoration: "none",
          }}
        >
          Need a Business Loan
        </Link>
      </div>

      <p style={{ marginTop: "20px" }}>
        Not sure which option to choose? Contact our team and we’ll guide you.
      </p>
    </div>
  );
}
