"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function InvestorsFundingPropertyResidentialPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Residential Property Funding</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/investors/funding/property/residential">Back</Link>
    </div>
  );
}

export default function InvestorsFundingPropertyResidentialPage() {
  return (
    <Suspense>
      <InvestorsFundingPropertyResidentialPageInner />
    </Suspense>
  );
}
