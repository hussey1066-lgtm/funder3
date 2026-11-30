"use client";

import { useRouter } from "next/navigation";

export default function GuarantorsPage() {
  const router = useRouter();

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "60px",
        color: "white",
      }}
    >
      <h1>Guarantors</h1>

      <p>
        Guarantor details page coming next.
      </p>

      <button
        onClick={() =>
          router.push(
            "/andy/funding/documents"
          )
        }
      >
        Continue
      </button>
    </main>
  );
}
