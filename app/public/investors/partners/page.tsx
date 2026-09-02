"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function InvestorsPartnersPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Investor Partners</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/investors/partners">Back</Link>
    </div>
  );
}

export default function InvestorsPartnersPage() {
  return (
    <Suspense>
      <InvestorsPartnersPageInner />
    </Suspense>
  );
}
