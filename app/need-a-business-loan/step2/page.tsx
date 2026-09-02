"use client";

import Link from "next/link";

export default function BusinessLoanStep2() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Business Loan – Step 2</h1>
      <p>Enter your company financials, growth plans, and required funding breakdown.</p>

      <Link href="/need-a-business-loan/step3">Continue to Step 3</Link>
    </div>
  );
}
