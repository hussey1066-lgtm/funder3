"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import retail from "../../data/commercial/retail.json";
import offices from "../../data/commercial/offices.json";
import industrial from "../../data/commercial/industrial.json";

function CommercialPropertyPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Commercial Property</h1>

      <h2>Retail</h2>
      <pre>{JSON.stringify(retail, null, 2)}</pre>

      <h2>Offices</h2>
      <pre>{JSON.stringify(offices, null, 2)}</pre>

      <h2>Industrial</h2>
      <pre>{JSON.stringify(industrial, null, 2)}</pre>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/commercial-property">Back</Link>
    </div>
  );
}

export default function CommercialPropertyPage() {
  return (
    <Suspense>
      <CommercialPropertyPageInner />
    </Suspense>
  );
}
