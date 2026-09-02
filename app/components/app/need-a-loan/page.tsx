"use client";

import Link from "next/link";

export default function NeedALoanPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Need a Loan?</h1>
      <p>Select the type of loan to continue:</p>

      <ul>
        <li>
          <Link href="/need-a-loan/personal">Personal Loan</Link>
        </li>
        <li>
          <Link href="/need-a-loan/business">Business Loan</Link>
        </li>
      </ul>

      <Link href="/">Back to Home</Link>
    </div>
  );
}
