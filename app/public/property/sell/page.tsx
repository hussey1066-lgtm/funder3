"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function SellPropertyPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Sell a Property</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/property/sell">Back</Link>
    </div>
  );
}

export default function SellPropertyPage() {
  return (
    <Suspense>
      <SellPropertyPageInner />
    </Suspense>
  );
}
