"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function LoanPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Loan Options</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/loan">Back</Link>
    </div>
  );
}

export default function LoanPage() {
  return (
    <Suspense>
      <LoanPageInner />
    </Suspense>
  );
}
