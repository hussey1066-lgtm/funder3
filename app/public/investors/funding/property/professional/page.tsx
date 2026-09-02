"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function InvestorsFundingPropertyProfessionalPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Property Funding for Professionals</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/investors/funding/property/professional">Back</Link>
    </div>
  );
}

export default function InvestorsFundingPropertyProfessionalPage() {
  return (
    <Suspense>
      <InvestorsFundingPropertyProfessionalPageInner />
    </Suspense>
  );
}
