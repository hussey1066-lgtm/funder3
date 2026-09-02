"use client";
"use client";



import { useRouter } from "next/navigation";
import { useState } from "react";

export default function BusinessStep4() {
  const router = useRouter();

  const [files, setFiles] = useState({
    financialStatements: null,
    taxReturns: null,
    bankStatements: null,
    idDocument: null,
  });

  const handleFileChange = (e: any) => {
    const name = e.target.name;
    const file = e.target.files[0];
    setFiles({ ...files, [name]: file });
  };

  const handleNext = () => {
    router.push("/applications/business/step-5");
  };

  const handleBack = () => {
    router.push("/applications/business/step-3");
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
      <h1 style={{ fontSize: "26px", marginBottom: "10px", textAlign: "center" }}>
        business loan application
      </h1>
      <p style={{ fontSize: "16px", marginBottom: "30px", textAlign: "center" }}>
        step 4 — upload your documents
      </p>

      <div
        style={{
          maxWidth: "420px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        <div>
          <label style={{ fontSize: "14px", textTransform: "lowercase" }}>
            financial statements (last 2 years)
          </label>
          <input
            type="file"
            name="financialStatements"
            onChange={handleFileChange}
            style={{
              marginTop: "10px",
              color: "white",
              textTransform: "lowercase",
            }}
          />
        </div>

        <div>
          <label style={{ fontSize: "14px", textTransform: "lowercase" }}>
            tax returns (last 2 years)
          </label>
          <input
            type="file"
            name="taxReturns"
            onChange={handleFileChange}
            style={{
              marginTop: "10px",
              color: "white",
              textTransform: "lowercase",
            }}
          />
        </div>

        <div>
          <label style={{ fontSize: "14px", textTransform: "lowercase" }}>
            recent bank statements (last 3 months)
          </label>
          <input
            type="file"
            name="bankStatements"
            onChange={handleFileChange}
            style={{
              marginTop: "10px",
              color: "white",
              textTransform: "lowercase",
            }}
          />
        </div>

        <div>
          <label style={{ fontSize: "14px", textTransform: "lowercase" }}>
            proof of id (director or owner)
          </label>
          <input
            type="file"
            name="idDocument"
            onChange={handleFileChange}
            style={{
              marginTop: "10px",
              color: "white",
              textTransform: "lowercase",
            }}
          />
        </div>

        <button
          onClick={handleNext}
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "20px",
            background: "#222",
            border: "1px solid #444",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
            textTransform: "lowercase",
            fontSize: "16px",
          }}
        >
          continue to step 5
        </button>

        <button
          onClick={handleBack}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "10px",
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

      <p style={{ marginTop: "40px", textAlign: "center", fontSize: "14px" }}>
        if you need help, message or call us anytime.
      </p>
    </div>
  );
}
