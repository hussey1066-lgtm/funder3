"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function InvestorsFundingPropertyDevelopmentPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Property Development Funding</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/investors/funding/property/development">Back</Link>
    </div>
  );
}

export default function InvestorsFundingPropertyDevelopmentPage() {
  return (
    <Suspense>
      <InvestorsFundingPropertyDevelopmentPageInner />
    </Suspense>
  );
}
