"use client";

import Link from "next/link";

export default function BusinessLoanStep1() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Need a Business Loan – Step 1</h1>
      <p>Provide your business details and funding requirements to begin the application.</p>

      <Link href="/need-a-business-loan/step2">Continue to Step 2</Link>
    </div>
  );
}
