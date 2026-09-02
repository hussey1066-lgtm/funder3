"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function InvestorsFundingGlobalPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Global Funding Opportunities</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/investors/funding/global">Back</Link>
    </div>
  );
}

export default function InvestorsFundingGlobalPage() {
  return (
    <Suspense>
      <InvestorsFundingGlobalPageInner />
    </Suspense>
  );
}
