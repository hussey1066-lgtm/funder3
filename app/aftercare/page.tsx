"use client";
"use client";
"use client";


import { useRouter } from "next/navigation";

export default function AftercarePage() {
  const router = useRouter();

  const proceed = () => {
    router.push("/aftercare/contact");
  };

  return (
    <div style={{ padding: "60px", color: "white" }}>
      <h1>Aftercare Services</h1>
      <p>Legal, accounting, and support services.</p>

      <button
        onClick={proceed}
        style={{
          padding: "12px",
          background: "#0070f3",
          border: "none",
          color: "white",
          borderRadius: "8px",
          marginTop: "30px",
          cursor: "pointer",
        }}
      >
        Proceed Further
      </button>
    </div>
  );
}
