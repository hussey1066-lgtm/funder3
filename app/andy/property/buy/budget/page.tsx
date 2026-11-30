"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PropertyBudgetPage() {
  const router = useRouter();

  const [budget, setBudget] =
    useState("");

  const continueJourney = () => {
    if (!budget.trim()) return;

    const existing = JSON.parse(
      localStorage.getItem(
        "funder3-application"
      ) || "{}"
    );

    localStorage.setItem(
      "funder3-application",
      JSON.stringify({
        ...existing,
        propertyBudget: budget,
        updatedAt:
          new Date().toISOString(),
      })
    );

    router.push(
      "/andy/property/buy/funding"
    );
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#020617,#07153d,#020617)",
        color: "#fff",
        padding: "20px",
      }}
    >
      <div
        style={{
          maxWidth: "500px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          <img
            src="/images/rs=w_600,h_600,cg_true.webp"
            alt="Andy"
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              border:
                "3px solid #d4af37",
            }}
          />

          <h1
            style={{
              color: "#38bdf8",
              marginTop: "20px",
            }}
          >
            Andy Property
          </h1>
        </div>

        <div
          style={{
            background:
              "rgba(7,21,61,0.45)",
            borderRadius: "20px",
            padding: "24px",
            marginBottom: "20px",
          }}
        >
          <p
            style={{
              fontSize: "18px",
              lineHeight: 1.7,
            }}
          >
            Perfect.
          </p>

          <p
            style={{
              fontSize: "18px",
              lineHeight: 1.7,
            }}
          >
            And roughly what sort of
            budget are you working
            with?
          </p>

          <p
            style={{
              marginTop: "15px",
              opacity: 0.8,
            }}
          >
            A rough figure is fine.
          </p>
        </div>

        <input
          type="text"
          value={budget}
          onChange={(e) =>
            setBudget(
              e.target.value
            )
          }
          placeholder="e.g. £250,000"
          style={{
            width: "100%",
            padding: "18px",
            borderRadius: "14px",
            border:
              "1px solid rgba(255,255,255,0.15)",
            background:
              "#07153d",
            color: "#fff",
            fontSize: "16px",
            marginBottom: "16px",
            boxSizing:
              "border-box",
          }}
        />

        <button
          onClick={
            continueJourney
          }
          disabled={!budget}
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "14px",
            border: "none",
            background:
              "#d4af37",
            color: "#000",
            fontWeight: 700,
            cursor: "pointer",
            marginBottom: "12px",
          }}
        >
          Continue →
        </button>

        <button
          onClick={() =>
            router.back()
          }
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "14px",
            background:
              "transparent",
            color: "#fff",
            border:
              "1px solid rgba(255,255,255,0.15)",
          }}
        >
          ← Back
        </button>
      </div>
    </main>
  );
}
