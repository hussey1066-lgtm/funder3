"use client";
"use client";



import { useRouter } from "next/navigation";

export default function InvestorApplicationDetails() {
  const router = useRouter();

  const goBack = () => {
    router.push("/investors/applications");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "white",
        padding: "50px 20px",
        boxSizing: "border-box",
      }}
    >
      <h1
        style={{
          fontSize: "30px",
          marginBottom: "20px",
          textAlign: "center",
          textTransform: "lowercase",
        }}
      >
        application details
      </h1>

      <div
        style={{
          maxWidth: "650px",
          margin: "0 auto",
          background: "#111",
          padding: "30px",
          borderRadius: "8px",
          border: "1px solid #333",
        }}
      >
        <h2
          style={{
            fontSize: "22px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          ai tech startup — £25,000 offer
        </h2>

        <p
          style={{
            fontSize: "15px",
            opacity: 0.9,
            marginBottom: "20px",
            textTransform: "lowercase",
          }}
        >
          your investment application is currently under review. the business may
          request additional documents or send updates.
        </p>

        <h3
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          status
        </h3>
        <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
          under review
        </p>

        <h3
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          submitted
        </h3>
        <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
          14 july 2026
        </p>

        <h3
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          your message
        </h3>
        <p
          style={{
            fontSize: "14px",
            opacity: 0.9,
            marginBottom: "20px",
            background: "#000",
            padding: "12px",
            borderRadius: "6px",
            border: "1px solid #333",
            textTransform: "lowercase",
          }}
        >
          looking forward to supporting your growth. happy to discuss terms anytime.
        </p>

        <button
          onClick={goBack}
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
          go back
        </button>
      </div>

      <p
        style={{
          marginTop: "50px",
          textAlign: "center",
          fontSize: "14px",
          opacity: 0.8,
          textTransform: "lowercase",
        }}
      >
        if you need help, message or call us anytime.
      </p>
    </div>
  );
}
