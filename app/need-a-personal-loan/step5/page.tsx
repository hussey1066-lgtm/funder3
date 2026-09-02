"use client";
import Link from "next/link";

export default function PersonalLoanStep5() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Personal Loan – Step 5</h1>
      <p>Review and accept loan terms & conditions.</p>

      <Link href="/need-a-personal-loan/step6">Continue to Step 6</Link>
      <div style={{ marginTop: "20px" }}>
        <Link href="/need-a-personal-loan/step4">Back to Step 4</Link>
      </div>
    </div>
  );
}
