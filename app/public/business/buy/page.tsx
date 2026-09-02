"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function BuyBusinessPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Buy a Business</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/business/buy">Back</Link>
    </div>
  );
}

export default function BuyBusinessPage() {
  return (
    <Suspense>
      <BuyBusinessPageInner />
    </Suspense>
  );
}
