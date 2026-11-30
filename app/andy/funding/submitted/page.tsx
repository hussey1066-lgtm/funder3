"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SubmittedPage() {
  const router = useRouter();

  const [reference, setReference] =
    useState("");

  useEffect(() => {
    const generatedReference =
      "FUND-" +
      Math.floor(
        100000 +
          Math.random() * 900000
      );

    setReference(
      generatedReference
    );

    const existing = JSON.parse(
      localStorage.getItem(
        "funder3-application"
      ) || "{}"
    );

    localStorage.setItem(
      "funder3-submission",
      JSON.stringify({
        reference:
          generatedReference,
        submittedAt:
          new Date().toISOString(),
        product:
          existing.product,
      })
    );
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#020617,#07153d,#020617)",
        color: "#fff",
        padding: "60px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background:
            "rgba(7,21,61,0.45)",
          backdropFilter:
            "blur(12px)",
          border:
            "1px solid rgba(255,255,255,0.08)",
          borderRadius: "32px",
          padding: "50px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent:
              "center",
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
            color: "#38bdf8",
            marginBottom: "20px",
          }}
        >
          Application Submitted
        </h1>

        <h2
          style={{
            color: "#d4af37",
            marginBottom: "30px",
          }}
        >
          Thank you for your
          application
        </h2>

        <p
          style={{
            fontSize: "18px",
            marginBottom: "30px",
          }}
        >
          Andy has successfully
          recorded your funding
          enquiry.
        </p>

        <div
          style={{
            background:
              "#07153d",
            borderRadius:
              "16px",
            padding: "25px",
            marginBottom: "30px",
          }}
        >
          <h3>
            Reference Number
          </h3>

          <div
            style={{
              fontSize: "32px",
              fontWeight: 700,
              color: "#d4af37",
              marginTop: "15px",
            }}
          >
            {reference}
          </div>
        </div>

        <p
          style={{
            marginBottom: "30px",
          }}
        >
          A member of the team
          will review your
          application and contact
          you shortly.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent:
              "center",
            gap: "12px",
            flexWrap: "wrap",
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
            Return Home
          </button>

          <button
            onClick={() =>
              alert(
                "Callback booking coming soon."
              )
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
            Arrange a Call
          </button>
        </div>
      </div>
    </main>
  );
}
