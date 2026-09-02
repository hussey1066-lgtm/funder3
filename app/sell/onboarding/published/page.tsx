"use client";

import { useRouter } from "next/navigation";

export default function PublishedPage() {
  const router = useRouter();

  function finish() {
    router.push("/sell/dashboard");
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Your Listing Is Now Published</h1>
      <p>Your business listing is live and visible to buyers.</p>

      <button
        onClick={finish}
        style={{
          marginTop: "40px",
          padding: "12px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Go to Seller Dashboard
      </button>
    </div>
  );
}
