"use client";
"use client";


import { useRouter } from "next/navigation";

export default function PropertyPage() {
  const router = useRouter();

  const proceed = () => {
    router.push("/public-pages/property/contact");
  };

  return (
    <div style={{ padding: "60px", color: "white" }}>
      <h1>Commercial Property</h1>
      <p>Browse commercial property opportunities.</p>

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
