"use client";

import { useRouter } from "next/navigation";

export default function ListRentalPropertyPage() {
  const router = useRouter();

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
          textAlign: "center",
        }}
      >
        <img
          src="/images/rs=w_600,h_600,cg_true.webp"
          alt="Andy"
          style={{
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            border: "3px solid #d4af37",
            marginBottom: "20px",
          }}
        />

        <h1
          style={{
            color: "#38bdf8",
          }}
        >
          Andy Property
        </h1>

        <div
          style={{
            background:
              "rgba(7,21,61,0.45)",
            borderRadius: "20px",
            padding: "24px",
            marginTop: "20px",
          }}
        >
          <p
            style={{
              fontSize: "18px",
              lineHeight: 1.7,
            }}
          >
            I can see you'd like to
            list a rental property.
          </p>

          <p
            style={{
              opacity: 0.85,
              marginTop: "15px",
            }}
          >
            Let's create your rental
            listing and find suitable
            tenants.
          </p>
        </div>

        <button
          onClick={() =>
            alert(
              "Next rental listing step"
            )
          }
          style={{
            width: "100%",
            marginTop: "25px",
            padding: "16px",
            borderRadius: "14px",
            border: "none",
            background: "#d4af37",
            color: "#000",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Continue →
        </button>
      </div>
    </main>
  );
}
