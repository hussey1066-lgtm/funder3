"use client";

import Link from "next/link";

export default function PersonalLoanStep3() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Personal Loan – Step 3</h1>
      <p>Review your application details before submitting.</p>

      <ul>
        <li>Loan amount requested</li>
        <li>Income details</li>
        <li>Repayment preferences</li>
      </ul>

      <button style={{ marginTop: "20px", padding: "10px 20px" }}>
        Submit Application
      </button>

      <div style={{ marginTop: "20px" }}>
        <Link href="/need-a-personal-loan/step2">Back to Step 2</Link>
      </div>
    </div>
  );
}
