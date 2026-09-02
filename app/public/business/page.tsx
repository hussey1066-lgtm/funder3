"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function BusinessMarketPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Business Market</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/business">Back</Link>
    </div>
  );
}

export default function BusinessMarketPage() {
  return (
    <Suspense>
      <BusinessMarketPageInner />
    </Suspense>
  );
}
