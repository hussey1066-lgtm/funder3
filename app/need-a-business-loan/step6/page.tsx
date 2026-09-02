"use client";
import Link from "next/link";

export default function BusinessLoanStep6() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Business Loan – Step 6</h1>
      <p>Final review of your business loan application before submission.</p>

      <button style={{ marginTop: "20px" }}>Submit Application</button>
      <div style={{ marginTop: "20px" }}>
        <Link href="/need-a-business-loan/success">Go to Success Page</Link>
      </div>
      <div style={{ marginTop: "20px" }}>
        <Link href="/need-a-business-loan/step5">Back to Step 5</Link>
      </div>
    </div>
  );
}
