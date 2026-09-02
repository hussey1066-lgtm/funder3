"use client";
"use client";
"use client";


import { useRouter } from "next/navigation";

export default function AftercareContact() {
  const router = useRouter();

  const finish = () => {
    router.push("/");
  };

  return (
    <div style={{ padding: "60px", color: "white" }}>
      <h1>Contact Aftercare</h1>
      <p>Provide your details and we will connect you with the service provider.</p>

      <button
        onClick={finish}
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
        Done
      </button>
    </div>
  );
}
