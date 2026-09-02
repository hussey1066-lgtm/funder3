"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function InvestorsFundingPropertyOtherPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Other Property Funding Options</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/investors/funding/property/other">Back</Link>
    </div>
  );
}

export default function InvestorsFundingPropertyOtherPage() {
  return (
    <Suspense>
      <InvestorsFundingPropertyOtherPageInner />
    </Suspense>
  );
}
