"use client";
import Link from "next/link";

export default function PersonalLoanStep6() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Personal Loan – Step 6</h1>
      <p>Final review of your application before submission.</p>

      <button style={{ marginTop: "20px" }}>Submit Application</button>
      <div style={{ marginTop: "20px" }}>
        <Link href="/need-a-personal-loan/success">Go to Success Page</Link>
      </div>
      <div style={{ marginTop: "20px" }}>
        <Link href="/need-a-personal-loan/step5">Back to Step 5</Link>
      </div>
    </div>
  );
}
