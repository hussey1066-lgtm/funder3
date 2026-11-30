
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ConsentPage() {
  const router = useRouter();

  const [
    confirmAccuracy,
    setConfirmAccuracy,
  ] = useState(false);

  const [
    confirmProcessing,
    setConfirmProcessing,
  ] = useState(false);

  const [
    confirmPrivacy,
    setConfirmPrivacy,
  ] = useState(false);

  const [
    marketingEmail,
    setMarketingEmail,
  ] = useState(false);

  const [
    marketingSms,
    setMarketingSms,
  ] = useState(false);

  const canContinue =
    confirmAccuracy &&
    confirmProcessing &&
    confirmPrivacy;

const handleSubmit = async () => {
  const application =
    JSON.parse(
      localStorage.getItem(
        "funder3-application"
      ) || "{}"
    );

  const response = await fetch(
    "/api/funding/submit",
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(
        application
      ),
    }
  );

  const result =
    await response.json();

  if (!result.success) {
    alert(
      "Submission failed."
    );
    return;
  }

  localStorage.setItem(
    "funder3-reference",
    result.reference
  );

  router.push(
    "/andy/funding/submitted"
  );
};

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
          Before I submit your
          application, I need your
          confirmation
        </h2>

        <div
          style={{
            background: "#07153d",
            padding: "25px",
            borderRadius: "16px",
            marginBottom: "20px",
          }}
        >
          <h3
            style={{
              color: "#d4af37",
              marginBottom: "20px",
            }}
          >
            Required Consents
          </h3>

          <label
            style={{
              display: "block",
              marginBottom: "16px",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={
                confirmAccuracy
              }
              onChange={(e) =>
                setConfirmAccuracy(
                  e.target.checked
                )
              }
            />{" "}
            I confirm the
            information provided is
            true, accurate and
            current to the best of
            my knowledge.
          </label>

          <label
            style={{
              display: "block",
              marginBottom: "16px",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={
                confirmProcessing
              }
              onChange={(e) =>
                setConfirmProcessing(
                  e.target.checked
                )
              }
            />{" "}
            I consent to Funder3
            processing my
            information for the
            purpose of assessing my
            funding requirements.
          </label>

          <label
            style={{
              display: "block",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={
                confirmPrivacy
              }
              onChange={(e) =>
                setConfirmPrivacy(
                  e.target.checked
                )
              }
            />{" "}
            I have read and agree to
            the Privacy Policy and
            Terms of Business.
          </label>
        </div>

        <div
          style={{
            background: "#07153d",
            padding: "25px",
            borderRadius: "16px",
            marginBottom: "30px",
          }}
        >
          <h3
            style={{
              color: "#d4af37",
              marginBottom: "20px",
            }}
          >
            Optional Marketing
          </h3>

          <label
            style={{
              display: "block",
              marginBottom: "16px",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={
                marketingEmail
              }
              onChange={(e) =>
                setMarketingEmail(
                  e.target.checked
                )
              }
            />{" "}
            Keep me informed about
            future funding
            opportunities by email.
          </label>

          <label
            style={{
              display: "block",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={
                marketingSms
              }
              onChange={(e) =>
                setMarketingSms(
                  e.target.checked
                )
              }
            />{" "}
            Keep me informed about
            future funding
            opportunities by SMS.
          </label>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
          }}
        >
          <button
            onClick={() =>
              router.push(
                "/andy/funding/review"
              )
            }
            style={{
              background: "#07153d",
              color: "#fff",
              padding:
                "14px 24px",
              borderRadius:
                "12px",
              border:
                "1px solid rgba(255,255,255,0.15)",
            }}
          >
            ← Back
          </button>

          <button
            onClick={handleSubmit}
            disabled={!canContinue}
            style={{
              background:
                canContinue
                  ? "#d4af37"
                  : "#666",
              color: "#000",
              padding:
                "14px 24px",
              borderRadius:
                "12px",
              border: "none",
              fontWeight: 700,
              cursor:
                canContinue
                  ? "pointer"
                  : "not-allowed",
            }}
          >
            Submit Application →
          </button>
        </div>
      </div>
    </main>
  );
}
