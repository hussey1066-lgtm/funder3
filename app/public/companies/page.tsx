"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function CompaniesPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Companies</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/companies">Back</Link>
    </div>
  );
}

export default function CompaniesPage() {
  return (
    <Suspense>
      <CompaniesPageInner />
    </Suspense>
  );
}
