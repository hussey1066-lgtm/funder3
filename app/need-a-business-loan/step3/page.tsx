"use client";

import Link from "next/link";

export default function BusinessLoanStep3() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Business Loan – Step 3</h1>
      <p>Review your business loan application before submitting.</p>

      <ul>
        <li>Funding requirements</li>
        <li>Company financials</li>
        <li>Growth plans</li>
      </ul>

      <button style={{ marginTop: "20px", padding: "10px 20px" }}>
        Submit Application
      </button>

      <div style={{ marginTop: "20px" }}>
        <Link href="/need-a-business-loan/step2">Back to Step 2</Link>
      </div>
    </div>
  );
}
