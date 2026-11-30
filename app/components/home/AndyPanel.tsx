"use client";

import Image from "next/image";

import { useRouter } from "next/navigation";

export default function AndyPanel() {
  const router = useRouter();
  return (
    <div
style={{
  width: "280px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "20px",
  marginTop: "-10px",
}}
    >
      <Image
        src="/images/rs=w_600,h_600,cg_true.webp"
        alt="Andy AI"
        width={120}
        height={120}
        style={{
          borderRadius: "50%",
          border: "4px solid #d4af37",
          boxShadow: "0 0 25px rgba(212,175,55,0.4)",
          objectFit: "cover",
        }}
      />

      <div
        style={{
          width: "100%",
          background: "rgba(7,21,61,0.25)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.05)",
          borderRadius: "20px",
          padding: "20px",
          color: "white",
        }}
      >
        <div
          style={{
            color: "#38bdf8",
            fontSize: "20px",
            fontWeight: "700",
            marginBottom: "12px",
          }}
        >
          Andy AI
        </div>

        <h2
          style={{
            margin: "0 0 16px 0",
            fontSize: "22px",
            lineHeight: "1.2",
          }}
        >
          Every journey
          <br />
          starts somewhere.
        </h2>

        <p style={{ marginBottom: "12px" }}>
          Explore one of the six marketplaces.
        </p>

        <p>Looking to buy?</p>
        <p>Looking to sell?</p>
        <p>Looking to invest?</p>
        <p>Looking for funding?</p>
        <p>Looking for  services?</p>

        <p
          style={{
            marginTop: "18px",
            opacity: 0.9,
            lineHeight: "1.6",
          }}
        >
          I'm here to guide you through every step of the
          journey and help identify opportunities that
          match your goals.
        </p>

<button
  onClick={() => router.push("/andy")}
  style={{
            marginTop: "24px",
            width: "100%",
            height: "52px",
            border: "none",
            borderRadius: "12px",
            background:
              "linear-gradient(135deg,#2563eb,#1d4ed8)",
            color: "white",
            fontSize: "18px",
            fontWeight: "700",
            cursor: "pointer",
          }}
        >
          Ask Andy →
        </button>
      </div>
    </div>
  );
}
