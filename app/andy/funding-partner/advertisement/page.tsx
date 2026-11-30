"use client";

import { useRouter } from "next/navigation";

export default function FundingPartnerAdvertisementPage() {
  const router = useRouter();

  const chooseOption = (
    createAdvert: boolean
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
        createAdvertisement:
          createAdvert,
        updatedAt:
          new Date().toISOString(),
      })
    );

    if (createAdvert) {
      router.push(
        "/andy/funding-partner/advert-card"
      );
    } else {
      router.push(
        "/andy/funding-partner/submit"
      );
    }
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
        <h1
          style={{
            textAlign: "center",
            color: "#38bdf8",
          }}
        >
          Andy Funding Partner
        </h1>

        <div
          style={{
            background:
              "rgba(7,21,61,0.45)",
            borderRadius: "20px",
            padding: "24px",
            marginTop: "25px",
            marginBottom: "25px",
          }}
        >
          <p
            style={{
              fontSize: "18px",
              lineHeight: 1.7,
            }}
          >
            Before we finish,
            would you like to create
            a free advertisement card
            on Funder3?
          </p>

          <p
            style={{
              opacity: 0.85,
              marginTop: "15px",
            }}
          >
            Your card can be displayed
            within the Funding Marketplace
            so borrowers can discover
            your services.
          </p>
        </div>

        <button
          onClick={() =>
            chooseOption(true)
          }
          style={{
            width: "100%",
            padding: "18px",
            marginBottom: "12px",
            borderRadius: "14px",
            border: "none",
            background: "#22c55e",
            color: "#000",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Yes, Create My Free Advertisement
        </button>

        <button
          onClick={() =>
            chooseOption(false)
          }
          style={{
            width: "100%",
            padding: "18px",
            borderRadius: "14px",
            border:
              "1px solid rgba(255,255,255,0.15)",
            background: "#07153d",
            color: "#fff",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          No Thanks
        </button>
      </div>
    </main>
  );
}
