"use client";

import Link from "next/link";

export default function PersonalLoanStep2() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Personal Loan – Step 2</h1>
      <p>Provide your income details, repayment preferences, and any supporting documents.</p>

      <Link href="/need-a-personal-loan/step3">Continue to Step 3</Link>
    </div>
  );
}
