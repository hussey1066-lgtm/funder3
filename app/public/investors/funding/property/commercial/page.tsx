"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function InvestorsFundingPropertyCommercialPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Commercial Property Funding</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/investors/funding/property/commercial">Back</Link>
    </div>
  );
}

export default function InvestorsFundingPropertyCommercialPage() {
  return (
    <Suspense>
      <InvestorsFundingPropertyCommercialPageInner />
    </Suspense>
  );
}
