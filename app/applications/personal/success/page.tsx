"use client";
"use client";


import { useRouter } from "next/navigation";

export default function PersonalSuccess() {
  const router = useRouter();

  const goHome = () => {
    router.push("/");
  };

  return (
    <div style={{ padding: "60px", color: "white", textAlign: "center" }}>
      <h1>Application Submitted</h1>

      <p style={{ marginTop: "20px", marginBottom: '40px' }}>
        Your personal loan application has been successfully submitted.
        Our team will review your details and contact you shortly.
      </p>

      <button
        onClick={goHome}
        style={{
          padding: "12px 20px",
          background: "#0070f3",
          border: "none",
          color: "white",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Return Home
      </button>
    </div>
  );
}
