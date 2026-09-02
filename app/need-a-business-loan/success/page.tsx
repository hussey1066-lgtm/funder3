"use client";
import Link from "next/link";

export default function BusinessLoanSuccess() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Application Submitted</h1>
      <p>Thank you for applying for a business loan. Our team will contact you shortly.</p>

      <Link href="/">Back to Home</Link>
    </div>
  );
}
