"use client";

import { useState } from "react";

export default function BuyFlowV2() {
  const [step, setStep] = useState(1);

  const [answers, setAnswers] = useState({
    propertyType: "",
    country: "",
    location: "",
    budget: "",
    finance: "",
    timeline: "",
  });

  const update = (
    field: keyof typeof answers,
    value: string,
    nextStep: number
  ) => {
    setAnswers((prev) => ({
      ...prev,
      [field]: value,
    }));

    setStep(nextStep);
  };

  const Card = ({
    title,
    icon,
    colour,
    onClick,
  }: {
    title: string;
    icon: string;
    colour: string;
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      style={{
        background: colour,
        color: "#fff",
        border: "none",
        borderRadius: "24px",
        padding: "30px",
        cursor: "pointer",
        textAlign: "left",
        minHeight: "220px",
        width: "100%",
      }}
    >
      <div
        style={{
          fontSize: "56px",
          marginBottom: "20px",
        }}
      >
        {icon}
      </div>

      <div
        style={{
          fontSize: "28px",
          fontWeight: 700,
        }}
      >
        {title}
      </div>
    </button>
  );

  return (
    <div
      style={{
        maxWidth: "1400px",
        margin: "0 auto",
        color: "#fff",
      }}
    >
      <div
        style={{
          background:
            "linear-gradient(135deg,#111827,#0f172a,#000000)",
          borderRadius: "30px",
          padding: "50px",
          marginBottom: "40px",
        }}
      >
        <div
          style={{
            color: "#f59e0b",
            textTransform: "uppercase",
            letterSpacing: "4px",
            marginBottom: "10px",
          }}
        >
          Buy Property
        </div>

        <h1
          style={{
            fontSize: "64px",
            fontWeight: 900,
            marginBottom: "15px",
          }}
        >
          Let's Find Your Ideal Property
        </h1>

        <p
          style={{
            fontSize: "22px",
            color: "#d1d5db",
          }}
        >
          Tell Andy what you're looking for and I'll help
          find suitable opportunities.
        </p>
      </div>

      {step === 1 && (
        <>
          <h2 style={{ fontSize: "38px", marginBottom: "25px" }}>
            What type of property interests you?
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(280px,1fr))",
              gap: "20px",
            }}
          >
            <Card
              title="Residential Property"
              icon="🏡"
              colour="#2563eb"
              onClick={() =>
                update(
                  "propertyType",
                  "Residential Property",
                  2
                )
              }
            />

            <Card
              title="Commercial Property"
              icon="🏢"
              colour="#16a34a"
              onClick={() =>
                update(
                  "propertyType",
                  "Commercial Property",
                  2
                )
              }
            />

            <Card
              title="Land"
              icon="🌍"
              colour="#d97706"
              onClick={() =>
                update(
                  "propertyType",
                  "Land",
                  2
                )
              }
            />

            <Card
              title="Investment Property"
              icon="📈"
              colour="#9333ea"
              onClick={() =>
                update(
                  "propertyType",
                  "Investment Property",
                  2
                )
              }
            />
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h2 style={{ fontSize: "38px", marginBottom: "25px" }}>
            Where are you looking?
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(280px,1fr))",
              gap: "20px",
            }}
          >
            <Card
              title="United Kingdom"
              icon="🇬🇧"
              colour="#2563eb"
              onClick={() =>
                update(
                  "country",
                  "United Kingdom",
                  3
                )
              }
            />

            <Card
              title="Australia"
              icon="🇦🇺"
              colour="#16a34a"
              onClick={() =>
                update(
                  "country",
                  "Australia",
                  3
                )
              }
            />
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h2 style={{ fontSize: "38px", marginBottom: "25px" }}>
            Choose a Location
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(280px,1fr))",
              gap: "20px",
            }}
          >
            <Card
              title="London"
              icon="📍"
              colour="#4f46e5"
              onClick={() =>
                update(
                  "location",
                  "London",
                  4
                )
              }
            />

            <Card
              title="Manchester"
              icon="📍"
              colour="#4f46e5"
              onClick={() =>
                update(
                  "location",
                  "Manchester",
                  4
                )
              }
            />

            <Card
              title="Birmingham"
              icon="📍"
              colour="#4f46e5"
              onClick={() =>
                update(
                  "location",
                  "Birmingham",
                  4
                )
              }
            />

            <Card
              title="Liverpool"
              icon="📍"
              colour="#4f46e5"
              onClick={() =>
                update(
                  "location",
                  "Liverpool",
                  4
                )
              }
            />
          </div>
        </>
      )}

      {step === 4 && (
        <>
          <h2 style={{ fontSize: "38px", marginBottom: "25px" }}>
            What's your budget?
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(280px,1fr))",
              gap: "20px",
            }}
          >
            <Card
              title="Under £250k"
              icon="💷"
              colour="#2563eb"
              onClick={() =>
                update(
                  "budget",
                  "Under £250k",
                  5
                )
              }
            />

            <Card
              title="£250k - £500k"
              icon="💷"
              colour="#16a34a"
              onClick={() =>
                update(
                  "budget",
                  "£250k - £500k",
                  5
                )
              }
            />

            <Card
              title="£500k - £1m"
              icon="💷"
              colour="#d97706"
              onClick={() =>
                update(
                  "budget",
                  "£500k - £1m",
                  5
                )
              }
            />

            <Card
              title="£1m+"
              icon="💷"
              colour="#9333ea"
              onClick={() =>
                update(
         "budget",
                  "£1m+",
                  5
                )
              }
            />
          </div>
        </>
      )}

      {step === 5 && (
        <>
          <h2 style={{ fontSize: "38px", marginBottom: "25px" }}>
            How will you finance the purchase?
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(280px,1fr))",
              gap: "20px",
            }}
          >
            <Card
              title="Mortgage"
              icon="🏦"
              colour="#2563eb"
              onClick={() =>
                update(
                  "finance",
                  "Mortgage",
                  6
                )
              }
            />

            <Card
              title="Cash"
              icon="💰"
              colour="#16a34a"
              onClick={() =>
                update(
                  "finance",
                  "Cash",
                  6
                )
              }
            />
          </div>
        </>
      )}

      {step === 6 && (
        <>
          <h2 style={{ fontSize: "38px", marginBottom: "25px" }}>
            When are you hoping to buy?
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(280px,1fr))",
              gap: "20px",
            }}
          >
            <Card
              title="Immediately"
              icon="⚡"
              colour="#2563eb"
              onClick={() =>
                update(
                  "timeline",
                  "Immediately",
                  7
                )
              }
            />

            <Card
              title="Within 3 Months"
              icon="📅"
              colour="#16a34a"
              onClick={() =>
                update(
                  "timeline",
                  "Within 3 Months",
                  7
                )
              }
            />
          </div>
        </>
      )}

      {step === 7 && (
        <div
          style={{
            background: "#111827",
            padding: "35px",
            borderRadius: "24px",
          }}
        >
          <h2>Buyer Profile Created</h2>

          <p>🏡 {answers.propertyType}</p>
          <p>🌎 {answers.country}</p>
          <p>📍 {answers.location}</p>
          <p>💷 {answers.budget}</p>
          <p>🏦 {answers.finance}</p>
          <p>⏳ {answers.timeline}</p>

          <button
            onClick={() => setStep(8)}
            style={{
              marginTop: "20px",
              background: "#f59e0b",
              color: "#000",
              border: "none",
              padding: "15px 25px",
              borderRadius: "12px",
            }}
          >
            VIEW MATCHING PROPERTIES
          </button>
        </div>
      )}

{step === 8 && (
  <>
    <h2
      style={{
        fontSize: "40px",
        marginBottom: "25px",
      }}
    >
      Matching Properties Found
    </h2>

    <div
      style={{
        display: "grid",
        gap: "25px",
      }}
    >

      <div
        style={{
          background: "#1f2937",
          borderRadius: "24px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "260px",
            background:
              "linear-gradient(135deg,#475569,#1e293b)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "80px",
          }}
        >
          🏡
        </div>

        <div
          style={{
            padding: "30px",
          }}
        >
          <h3
            style={{
              fontSize: "32px",
              marginBottom: "15px",
            }}
          >
            Chelsea Apartment
          </h3>

          <p>📍 Chelsea, London SW3</p>
          <p>💷 £975,000</p>
          <p>🛏 2 Bedrooms</p>
          <p>🚿 2 Bathrooms</p>
          <p>📏 1,180 sq ft</p>

          <button
            style={{
              marginTop: "20px",
              background: "#f59e0b",
              color: "#000",
              border: "none",
              borderRadius: "12px",
              padding: "14px 22px",
              fontWeight: 700,
            }}
          >
            View Property
          </button>
        </div>
      </div>

      <div
        style={{
          background: "#1f2937",
          borderRadius: "24px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "260px",
            background:
              "linear-gradient(135deg,#312e81,#1e1b4b)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "80px",
          }}
        >
          🏙️
        </div>

        <div
          style={{
            padding: "30px",
          }}
        >
          <h3
            style={{
              fontSize: "32px",
              marginBottom: "15px",
            }}
          >
            Kensington Apartment
          </h3>

          <p>📍 Kensington, London W8</p>
          <p>💷 £1,000,000</p>
          <p>🛏 2 Bedrooms</p>
          <p>🚿 2 Bathrooms</p>
          <p>📏 1,240 sq ft</p>

          <button
            style={{
              marginTop: "20px",
              background: "#f59e0b",
              color: "#000",
              border: "none",
              borderRadius: "12px",
              padding: "14px 22px",
              fontWeight: 700,
            }}
          >
            View Property
          </button>
        </div>
      </div>

      <div
        style={{
          background: "#0f172a",
          padding: "30px",
          borderRadius: "24px",
        }}
      >
        <h3
          style={{
            fontSize: "28px",
            marginBottom: "20px",
          }}
        >
          Can't Find What You're Looking For?
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "15px",
          }}
        >
          <button
            onClick={() => setStep(1)}
            style={{
              background: "#2563eb",
              color: "#fff",
              border: 0,
              padding: "18px",
              borderRadius: "14px",
            }}
          >
            🔍 Refine Search
          </button>

          <button
            onClick={() => setStep(3)}
            style={{
              background: "#7c3aed",
              color: "#fff",
              border: 0,
              padding: "18px",
              borderRadius: "14px",
            }}
          >
            📍 Widen Search Area
          </button>

          <button
            onClick={() => setStep(9)}
            style={{
              background: "#16a34a",
              color: "#fff",
              border: 0,
              padding: "18px",
              borderRadius: "14px",
            }}
      {step === 9 && (
        <div
          style={{
            background: "#111827",
            padding: "35px",
            borderRadius: "24px",
          }}
        >
          <h2>Create Wanted Alert</h2>

          <p>
            Andy will notify you when suitable properties
            become available.
          </p>

          <button
            onClick={() => setStep(8)}
            style={{
              marginTop: "20px",
              background: "#f59e0b",
              color: "#000",
              border: "none",
              padding: "15px 25px",
              borderRadius: "12px",
            }}
          >
            Back To Results
          </button>
        </div>
      )}

      {step === 10 && (
        <div
          style={{
            background: "#111827",
            padding: "35px",
            borderRadius: "24px",
          }}
        >
          <h2>Ask Andy For Help</h2>

          <p>
            Andy can widen your search, explore nearby
            locations and suggest alternative opportunities.
          </p>

          <button
            onClick={() => setStep(8)}
            style={{
              marginTop: "20px",
              background: "#f59e0b",
              color: "#000",
              border: "none",
              padding: "15px 25px",
              borderRadius: "12px",
            }}
          >
            Back To Results
          </button>
        </div>
      )}
    </div>
  );
}          >
            🔔 Create Wanted Alert
          </button>

          <button
            onClick={() => setStep(10)}
            style={{
              background: "#ea580c",
              color: "#fff",
              border: 0,
              padding: "18px",
              borderRadius: "14px",
            }}
          >
            🤝 Ask Andy For Help
          </button>
        </div>
      </div>

    </div>
  </>
)}
