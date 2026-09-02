"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function ProfessionalPageInner() {
  const searchParams = useSearchParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Professional Services</h1>

      <p>Search params:</p>
      <pre>{JSON.stringify(Object.fromEntries(searchParams), null, 2)}</pre>

      <Link href="/public/professional">Back</Link>
    </div>
  );
}

export default function ProfessionalPage() {
  return (
    <Suspense>
      <ProfessionalPageInner />
    </Suspense>
  );
}
