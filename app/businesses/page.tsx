"use client";
"use client";


import { useRouter } from "next/navigation";

export default function BusinessesPage() {
  const router = useRouter();

  const proceed = () => {
    router.push("/businesses/contact");
  };

  return (
    <div style={{ padding: "60px", color: "white" }}>
      <h1>Businesses Seeking Investment</h1>
      <p>Create or browse investment opportunities.</p>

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
