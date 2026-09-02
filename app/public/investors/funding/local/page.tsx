"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function InvestorsFundingLocalPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Local Funding Opportunities</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/investors/funding/local">Back</Link>
    </div>
  );
}

export default function InvestorsFundingLocalPage() {
  return (
    <Suspense>
      <InvestorsFundingLocalPageInner />
    </Suspense>
  );
}
