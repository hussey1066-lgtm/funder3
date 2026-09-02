"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function LocalPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Local Opportunities</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/local">Back</Link>
    </div>
  );
}

export default function LocalPage() {
  return (
    <Suspense>
      <LocalPageInner />
    </Suspense>
  );
}
