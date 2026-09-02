"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function InvestmentPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Investment Opportunities</h1>
      <p>Browse businesses currently seeking investment. Each opportunity includes funding requirements, business details, and expected returns.</p>

      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>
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
