"use client";
"use client";



import { useRouter } from "next/navigation";

export default function InvestorOpportunityDetails() {
  const router = useRouter();

  const applyNow = () => {
    router.push("/investors/apply");
  };

  const goBack = () => {
    router.push("/investors/opportunities");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "white",
        padding: "50px 20px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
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
        opportunity details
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
        {/* summary */}
        <h2
          style={{
            fontSize: "22px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          ai tech startup — seeking £250k
        </h2>

        <p
          style={{
            fontSize: "15px",
            opacity: 0.9,
            marginBottom: "20px",
            textTransform: "lowercase",
          }}
        >
          building an advanced automation platform for small businesses. early traction
          with 1,200 active users and strong monthly growth.
        </p>

        {/* business overview */}
        <h3
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          business overview
        </h3>

        <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
          founded in 2023, the company focuses on ai‑powered workflow automation for
          small and medium businesses. the platform reduces manual tasks and increases
          operational efficiency.
        </p>

        {/* financial highlights */}
        <h3
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          financial highlights
        </h3>

        <p style={{ fontSize: "14px", opacity: 0.9 }}>current revenue: £22k / month</p>
        <p style={{ fontSize: "14px", opacity: 0.9 }}>burn rate: £12k / month</p>
        <p style={{ fontSize: "14px", opacity: 0.9 }}>runway: 14 months</p>
        <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
          projected revenue next 12 months: £480k
        </p>

        {/* expected returns */}
        <h3
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          expected investor return
        </h3>

        <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
          estimated 12–18% yearly return based on projected growth and subscription
          model expansion.
        </p>

        {/* call to action */}
        <button
          onClick={applyNow}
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
          apply for investment
        </button>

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
