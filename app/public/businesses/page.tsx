"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function BusinessesPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Businesses</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/businesses">Back</Link>
    </div>
  );
}

export default function BusinessesPage() {
  return (
    <Suspense>
      <BusinessesPageInner />
    </Suspense>
  );
}
