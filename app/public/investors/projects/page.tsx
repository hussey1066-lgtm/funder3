"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function InvestorsProjectsPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Investor Projects</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/investors/projects">Back</Link>
    </div>
  );
}

export default function InvestorsProjectsPage() {
  return (
    <Suspense>
      <InvestorsProjectsPageInner />
    </Suspense>
  );
}
