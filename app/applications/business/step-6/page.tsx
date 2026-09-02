"use client";
"use client";



import { useRouter } from "next/navigation";

export default function BusinessStep6() {
  const router = useRouter();

  const handleSubmit = () => {
    router.push("/applications/business/submit");
  };

  const handleBack = () => {
    router.push("/applications/business/step-5");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "white",
        padding: "40px 20px",
        boxSizing: "border-box",
      }}
    >
      <h1
        style={{
          fontSize: "26px",
          marginBottom: "10px",
          textAlign: "center",
          textTransform: "lowercase",
        }}
      >
        business loan application
      </h1>

      <p
        style={{
          fontSize: "16px",
          marginBottom: "30px",
          textAlign: "center",
          textTransform: "lowercase",
        }}
      >
        step 6 — final review
      </p>

      <div
        style={{
          maxWidth: "520px",
          margin: "0 auto",
          background: "#111",
          padding: "24px",
          borderRadius: "8px",
          border: "1px solid #333",
        }}
      >
        <h2
          style={{
            fontSize: "18px",
            marginBottom: "20px",
            textAlign: "center",
            textTransform: "lowercase",
          }}
        >
          please check all details before submitting
        </h2>

        {/* business details */}
        <div style={{ marginBottom: "20px" }}>
          <h3
            style={{
              fontSize: "16px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            business details
          </h3>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>business name — correct</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>registration number — correct</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>business type — correct</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>years trading — correct</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>website — correct</p>
        </div>

        {/* financial details */}
        <div style={{ marginBottom: "20px" }}>
          <h3
            style={{
              fontSize: "16px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            financial details
          </h3>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>annual turnover — correct</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>net profit — correct</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>business debts — correct</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>loan amount — correct</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>loan purpose — correct</p>
        </div>

        {/* ownership */}
        <div style={{ marginBottom: "20px" }}>
          <h3
            style={{
              fontSize: "16px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            ownership and contact
          </h3>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>owner name — correct</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>owner email — correct</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>owner phone — correct</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>ownership percentage — correct</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>number of owners — correct</p>
        </div>

        {/* documents */}
        <div style={{ marginBottom: "20px" }}>
          <h3
            style={{
              fontSize: "16px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            uploaded documents
          </h3>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>financial statements — verified</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>tax returns — verified</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>bank statements — verified</p>
          <p style={{ fontSize: "14px", opacity: 0.9 }}>proof of id — verified</p>
        </div>

        <p
          style={{
            fontSize: "13px",
            marginTop: "20px",
            marginBottom: "20px",
            textTransform: "lowercase",
            opacity: 0.8,
          }}
        >
          if anything needs changing, go back and update the relevant step.
        </p>

        <button
          onClick={handleSubmit}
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
          submit application
        </button>

        <button
          onClick={handleBack}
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
          marginTop: "40px",
          textAlign: "center",
          fontSize: "14px",
          textTransform: "lowercase",
        }}
      >
        if you need help, message or call us anytime.
      </p>
    </div>
  );
}
