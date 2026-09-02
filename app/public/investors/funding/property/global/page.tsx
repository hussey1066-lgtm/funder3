"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function InvestorsFundingPropertyGlobalPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Global Property Funding</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/investors/funding/property/global">Back</Link>
    </div>
  );
}

export default function InvestorsFundingPropertyGlobalPage() {
  return (
    <Suspense>
      <InvestorsFundingPropertyGlobalPageInner />
    </Suspense>
  );
}
