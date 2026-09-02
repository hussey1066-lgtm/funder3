"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function InvestmentPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Investment Opportunities</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/investment">Back</Link>
    </div>
  );
}

export default function InvestmentPage() {
  return (
    <Suspense>
      <InvestmentPageInner />
    </Suspense>
  );
}
