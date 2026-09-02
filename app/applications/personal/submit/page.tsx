"use client";
"use client";



import { useRouter } from "next/navigation";

export default function PersonalSubmit() {
  const router = useRouter();

  const goHome = () => {
    router.push("/");
  };

  const goDashboard = () => {
    router.push("/dashboard");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "white",
        padding: "40px 20px",
        boxSizing: "border-box",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "28px",
          marginBottom: "20px",
          textTransform: "lowercase",
        }}
      >
        application submitted
      </h1>

      <p
        style={{
          fontSize: "16px",
          marginBottom: "30px",
          textTransform: "lowercase",
        }}
      >
        thank you. your personal loan application has been successfully submitted.
      </p>

      <div
        style={{
          maxWidth: "480px",
          margin: "0 auto",
          background: "#111",
          padding: "24px",
          borderRadius: "8px",
          border: "1px solid #333",
        }}
      >
        <p
          style={{
            fontSize: "15px",
            marginBottom: "20px",
            textTransform: "lowercase",
            opacity: 0.9,
          }}
        >
          our team will now review your documents, financial information, and
          personal details. updates will be sent to your email and shown inside
          your dashboard.
        </p>

        <button
          onClick={goDashboard}
          style={{
            width: "100%",
            padding: "14px",
            background: "#222",
            border: "1px solid #444",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
            textTransform: "lowercase",
            fontSize: "16px",
            marginBottom: "12px",
          }}
        >
          go to dashboard
        </button>

        <button
          onClick={goHome}
          style={{
            width: "100%",
            padding: "12px",
            background: "#111",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
            textTransform: "lowercase",
            fontSize: "14px",
          }}
        >
          return home
        </button>
      </div>

      <p
        style={{
          marginTop: "40px",
          fontSize: "14px",
          textTransform: "lowercase",
        }}
      >
        if you need help, message or call us anytime.
      </p>
    </div>
  );
}
