"use client";
"use client";

import { useRouter } from "next/navigation";

export default function Step2Page() {
  const router = useRouter();

  function next() {
    router.push("/sell/onboarding/step-3");
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Step 2</h1>
      <p>Please complete the required information to continue.</p>

      <button
        onClick={next}
        style={{
          marginTop: "40px",
          padding: "12px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Continue
      </button>
    </div>
  );
}
