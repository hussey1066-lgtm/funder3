"use client";

import Link from "next/link";

export default function PersonalLoanStep1() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Need a Personal Loan – Step 1</h1>
      <p>Tell us about your loan needs. Fill in the basic details to continue.</p>

      <Link href="/need-a-personal-loan/step2">Continue to Step 2</Link>
    </div>
  );
}
