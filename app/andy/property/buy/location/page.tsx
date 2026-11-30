"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PropertyLocationPage() {
  const router = useRouter();

  const [location, setLocation] =
    useState("");

  const handleContinue = () => {
    if (!location.trim()) return;

    const existing = JSON.parse(
      localStorage.getItem(
        "funder3-application"
      ) || "{}"
    );

    localStorage.setItem(
      "funder3-application",
      JSON.stringify({
        ...existing,
        searchLocation: location,
        updatedAt:
          new Date().toISOString(),
      })
    );

    router.push(
      "/andy/property/buy/budget"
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
            Great.
          </p>

          <p
            style={{
              fontSize: "18px",
              lineHeight: 1.7,
            }}
          >
            Where would you ideally
            like the property to be
            located?
          </p>

          <p
            style={{
              opacity: 0.8,
              marginTop: "15px",
            }}
          >
            This could be a town,
            city, postcode, county,
            region or even simply
            "Anywhere".
          </p>
        </div>

        <input
          type="text"
          value={location}
          onChange={(e) =>
            setLocation(
              e.target.value
            )
          }
          placeholder="e.g. Manchester, London, Costa Blanca, Anywhere"
          style={{
            width: "100%",
            padding: "18px",
            borderRadius: "14px",
            border:
              "1px solid rgba(255,255,255,0.15)",
            background:
              "#07153d",
            color: "#fff",
            marginBottom: "16px",
            fontSize: "16px",
            boxSizing:
              "border-box",
          }}
        />

        <button
          onClick={handleContinue}
          disabled={!location}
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

