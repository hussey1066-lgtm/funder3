"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function InvestorsFundingBusinessesPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Funding for Businesses</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/investors/funding/businesses">Back</Link>
    </div>
  );
}

export default function InvestorsFundingBusinessesPage() {
  return (
    <Suspense>
      <InvestorsFundingBusinessesPageInner />
    </Suspense>
  );
}
