"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DocumentsPage() {
  const router = useRouter();

  const [documents, setDocuments] =
    useState<string[]>([]);

  const availableDocuments = [
    "Identification",
    "Proof Of Address",
    "Payslips",
    "Bank Statements",
    "P60",
    "Company Accounts",
    "Management Accounts",
    "Property Information",
    "Business Plan",
    "Financial Forecasts",
  ];

  const toggleDocument = (
    documentName: string
  ) => {
    setDocuments((prev) =>
      prev.includes(documentName)
        ? prev.filter(
            (item) =>
              item !== documentName
          )
        : [...prev, documentName]
    );
  };

  const handleContinue = () => {
    const existing = JSON.parse(
      localStorage.getItem(
        "funder3-application"
      ) || "{}"
    );

    localStorage.setItem(
      "funder3-application",
      JSON.stringify({
        ...existing,
        documents,
        currentRoute:
          "/andy/funding/review",
        updatedAt:
          new Date().toISOString(),
      })
    );

    router.push(
      "/andy/funding/review"
    );
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#020617,#07153d,#020617)",
        color: "white",
        padding: "60px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background:
            "rgba(7,21,61,0.45)",
          backdropFilter: "blur(12px)",
          border:
            "1px solid rgba(255,255,255,0.08)",
          borderRadius: "32px",
          padding: "50px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "20px",
          }}
        >
          <img
            src="/images/rs=w_600,h_600,cg_true.webp"
            alt="Andy"
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              border:
                "4px solid #d4af37",
            }}
          />
        </div>

        <h1
          style={{
            textAlign: "center",
            color: "#38bdf8",
            marginBottom: "15px",
          }}
        >
          Andy AI
        </h1>

        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          Which documents do you
          currently have available?
        </h2>

        {availableDocuments.map(
          (doc) => (
            <div
              key={doc}
              onClick={() =>
                toggleDocument(doc)
              }
              style={{
                marginBottom: "12px",
                padding: "20px",
                borderRadius: "18px",
                cursor: "pointer",
                background:
                  documents.includes(
                    doc
                  )
                    ? "rgba(37,99,235,0.25)"
                    : "#07153d",
                border:
                  documents.includes(
                    doc
                  )
                    ? "2px solid #38bdf8"
                    : "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                justifyContent:
                  "space-between",
              }}
            >
              <span>{doc}</span>

              <span>
                {documents.includes(
                  doc
                )
                  ? "✓"
                  : "○"}
              </span>
            </div>
          )
        )}

        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            marginTop: "30px",
          }}
        >
          <button
            onClick={() =>
              router.push(
                "/andy/funding/address"
              )
            }
            style={{
              background: "#07153d",
              color: "#fff",
              padding: "14px 24px",
              borderRadius: "12px",
              border:
                "1px solid rgba(255,255,255,0.15)",
              cursor: "pointer",
            }}
          >
            ← Back
          </button>

          <button
            onClick={
              handleContinue
            }
            style={{
              background: "#d4af37",
              color: "#000",
              padding: "14px 24px",
              borderRadius: "12px",
              border: "none",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Continue →
          </button>
        </div>
      </div>
    </main>
  );
}
