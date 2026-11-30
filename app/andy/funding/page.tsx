"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function FundingPage() {
  const router = useRouter();

  const [selectedProduct, setSelectedProduct] =
    useState("");

  const products = [
    "Residential Mortgage",
    "Remortgage",
    "Buy To Let",
    "Personal Loan",
    "Business Loan",
    "Commercial Mortgage",
    "Bridging Finance",
    "Development Finance",
    "Asset Finance",
    "Invoice Finance",
    "Investment Raise",
  ];

  const handleContinue = () => {
    if (!selectedProduct) return;

    localStorage.setItem(
      "funder3-application",
      JSON.stringify({
        product: selectedProduct,
        currentRoute:
          "/andy/funding/applicant",
        updatedAt:
          new Date().toISOString(),
      })
    );

    router.push(
      "/andy/funding/applicant"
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
            marginBottom: "40px",
          }}
        >
          What are you looking to fund
          today?
        </h2>

        {products.map((product) => (
          <div
            key={product}
            onClick={() =>
              setSelectedProduct(
                product
              )
            }
            style={{
              marginBottom: "12px",
              padding: "20px",
              borderRadius: "18px",
              cursor: "pointer",
              background:
                selectedProduct ===
                product
                  ? "rgba(37,99,235,0.25)"
                  : "#07153d",
              border:
                selectedProduct ===
                product
                  ? "2px solid #38bdf8"
                  : "1px solid rgba(255,255,255,0.1)",
              display: "flex",
              justifyContent:
                "space-between",
            }}
          >
            <span>{product}</span>

            <span>
              {selectedProduct ===
              product
                ? "✓"
                : "○"}
            </span>
          </div>
        ))}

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
              router.push("/")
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
            disabled={
              !selectedProduct
            }
            style={{
              background:
                selectedProduct
                  ? "#d4af37"
                  : "#666",
              color: "#000",
              padding: "14px 24px",
              borderRadius: "12px",
              border: "none",
              fontWeight: 700,
              cursor:
                selectedProduct
                  ? "pointer"
                  : "not-allowed",
            }}
          >
            Continue →
          </button>
        </div>
      </div>
    </main>
  );
}
