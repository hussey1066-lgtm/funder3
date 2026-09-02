"use client";

import { useRouter } from "next/navigation";

export default function PaymentConfirmationPage() {
  const router = useRouter();

  function finish() {
    router.push("/sell/onboarding/publish");
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Payment Successful</h1>
      <p>Your listing package has been activated.</p>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          maxWidth: "400px"
        }}
      >
        <h2>Thank You</h2>
        <p>Your payment has been processed and your listing is ready for publishing.</p>
      </div>

      <button
        onClick={finish}
        style={{
          marginTop: "40px",
          padding: "12px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Continue to Publish
      </button>
    </div>
  );
}
