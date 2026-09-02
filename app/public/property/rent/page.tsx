"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function RentPropertyPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Rent a Property</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/property/rent">Back</Link>
    </div>
  );
}

export default function RentPropertyPage() {
  return (
    <Suspense>
      <RentPropertyPageInner />
    </Suspense>
  );
}
