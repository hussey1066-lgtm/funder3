"use client";
import Link from "next/link";

export default function BusinessLoanStep4() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Business Loan – Step 4</h1>
      <p>Upload supporting documents (company registration, financial statements, etc.).</p>

      <Link href="/need-a-business-loan/step5">Continue to Step 5</Link>
      <div style={{ marginTop: "20px" }}>
        <Link href="/need-a-business-loan/step3">Back to Step 3</Link>
      </div>
    </div>
  );
}
