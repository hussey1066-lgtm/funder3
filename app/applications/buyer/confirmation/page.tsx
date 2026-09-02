"use client";

import { useRouter } from "next/navigation";

export default function BuyerConfirmationPage() {
  const router = useRouter();

  function finish() {
    router.push("/buyer/dashboard");
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Application Submitted</h1>
      <p>Your buyer application has been successfully submitted.</p>

      <button
        onClick={finish}
        style={{
          marginTop: "40px",
          padding: "12px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Go to Buyer Dashboard
      </button>
    </div>
  );
}
