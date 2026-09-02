"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function ResidentialPropertyPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Residential Property</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/property/rent">Back</Link>
    </div>
  );
}

export default function ResidentialPropertyPage() {
  return (
    <Suspense>
      <ResidentialPropertyPageInner />
    </Suspense>
  );
}
