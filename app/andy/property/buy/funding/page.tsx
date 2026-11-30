"use client";

import { useRouter } from "next/navigation";

export default function PropertyFundingPage() {
  const router = useRouter();

  const chooseFunding = (
    fundingType: string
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
        purchaseFundingType:
          fundingType,
        updatedAt:
          new Date().toISOString(),
      })
    );

    if (
      fundingType ===
      "Cash Purchase"
    ) {
      router.push(
        "/andy/property/buy/results"
      );
      return;
    }

    router.push(
      "/andy/funding"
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
            marginBottom: "24px",
          }}
        >
          <p
            style={{
              fontSize: "18px",
              lineHeight: 1.7,
            }}
          >
            Thanks.
          </p>

          <p
            style={{
              fontSize: "18px",
              lineHeight: 1.7,
            }}
          >
            How are you planning to
            fund the purchase?
          </p>

          <p
            style={{
              marginTop: "15px",
              opacity: 0.85,
            }}
          >
            This helps me determine
            whether we should look
            at properties, funding
            options, or both.
          </p>
        </div>

        {[
          "Cash Purchase",
          "Mortgage Required",
          "Commercial Mortgage Required",
          "Bridging Finance Required",
          "Development Finance Required",
          "Combination Of Cash & Funding",
          "Not Sure Yet",
        ].map((option) => (
          <button
            key={option}
            onClick={() =>
              chooseFunding(
                option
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
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            {option}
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
