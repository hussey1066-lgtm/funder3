"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function InvestorsFundingPropertyInternationalPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>International Property Funding</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/investors/funding/property/international">Back</Link>
    </div>
  );
}

export default function InvestorsFundingPropertyInternationalPage() {
  return (
    <Suspense>
      <InvestorsFundingPropertyInternationalPageInner />
    </Suspense>
  );
}
