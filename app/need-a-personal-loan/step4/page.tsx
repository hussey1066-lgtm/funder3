"use client";
import Link from "next/link";

export default function PersonalLoanStep4() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Personal Loan – Step 4</h1>
      <p>Upload supporting documents (ID, proof of income, etc.).</p>

      <Link href="/need-a-personal-loan/step5">Continue to Step 5</Link>
      <div style={{ marginTop: "20px" }}>
        <Link href="/need-a-personal-loan/step3">Back to Step 3</Link>
      </div>
    </div>
  );
}
