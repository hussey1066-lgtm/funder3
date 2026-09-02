"use client";
"use client";



import { useRouter } from "next/navigation";

export default function PersonalStep6() {
  const router = useRouter();

  const handleSubmit = () => {
    router.push("/applications/personal/submit");
  };

  const handleBack = () => {
    router.push("/applications/personal/step-5");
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
        personal loan application
      </h1>

      <p
        style={{
          fontSize: "16px",
          marginBottom: "30px",
          textAlign: "center",
          textTransform: "lowercase",
        }}
      >
        step 6 — review and submit
      </p>

      <div
        style={{
          maxWidth: "480px",
          margin: "0 auto",
          background: "#111",
          padding: "20px",
          borderRadius: "8px",
          border: "1px solid #333",
        }}
      >
        <h2
          style={{
            fontSize: "18px",
            marginBottom: "16px",
            textTransform: "lowercase",
            textAlign: "center",
          }}
        >
          please review your information
        </h2>

        <p style={{ fontSize: "14px", marginBottom: "10px", textTransform: "lowercase" }}>
          personal details — correct
        </p>
        <p style={{ fontSize: "14px", marginBottom: "10px", textTransform: "lowercase" }}>
          address details — correct
        </p>
        <p style={{ fontSize: "14px", marginBottom: "10px", textTransform: "lowercase" }}>
          employment and income — correct
        </p>
        <p style={{ fontSize: "14px", marginBottom: "10px", textTransform: "lowercase" }}>
          monthly expenses — correct
        </p>
        <p style={{ fontSize: "14px", marginBottom: "10px", textTransform: "lowercase" }}>
          uploaded documents — verified
        </p>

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
