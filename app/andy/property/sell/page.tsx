"use client";

import { useRouter } from "next/navigation";

export default function SellPropertyPage() {
  const router = useRouter();

  const selectPropertyType = (
    propertyType: string
  ) => {
    const existing = JSON.parse(
      localStorage.getItem(
        "funder3-application"
      ) || "{}"
    );

    localStorage.setItem(
      "funder3-application",
      JSON.stringify({
        ...existing,
        journey: "sell-property",
        propertyType,
        updatedAt:
          new Date().toISOString(),
      })
    );

    router.push(
      "/andy/property/sell/address"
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
            I can see you're looking
            to sell a property.
          </p>

          <p
            style={{
              marginTop: "15px",
              opacity: 0.85,
            }}
          >
            Let's start with the type
            of property you'd like to
            sell.
          </p>
        </div>

        {[
          "Residential Property",
          "Commercial Property",
          "Land",
          "Development Site",
          "Mixed Use Property",
        ].map((type) => (
          <button
            key={type}
            onClick={() =>
              selectPropertyType(
                type
              )
            }
            style={{
              width: "100%",
              padding: "18px",
              marginBottom: "12px",
              borderRadius: "14px",
              border:
                "1px solid rgba(255,255,255,0.15)",
              background:
                "#07153d",
              color: "#fff",
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            {type}
          </button>
        ))}

        <button
          onClick={() =>
            router.back()
          }
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "10px",
            background:
              "transparent",
            color: "#fff",
            border:
              "1px solid rgba(255,255,255,0.15)",
            borderRadius: "12px",
          }}
        >
          ← Back
        </button>
      </div>
    </main>
  );
}
