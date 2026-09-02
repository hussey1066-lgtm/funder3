"use client";
import { useRouter } from "next/navigation";

export default function NavBar() {
  const router = useRouter();

  return (
    <nav
      style={{
        width: "100%",
        background: "#111",
        padding: "20px",
        borderBottom: "1px solid #333",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
      }}
    >
      {/* LEFT SIDE */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <span
          style={{ fontSize: "24px", fontWeight: "bold", cursor: "pointer" }}
          onClick={() => router.push("/")}
        >
          funder
        </span>

        <span style={{ cursor: "pointer" }} onClick={() => router.push("/investors")}>
          investors
        </span>

        <span style={{ cursor: "pointer" }} onClick={() => router.push("/businesses")}>
          businesses
        </span>

        <span style={{ cursor: "pointer" }} onClick={() => router.push("/business-market")}>
          business market
        </span>

        <span
          style={{ cursor: "pointer" }}
          onClick={() => router.push("/public-pages/property")}
        >
          property
        </span>

        <span style={{ cursor: "pointer" }} onClick={() => router.push("/agents")}>
          agents
        </span>

        <span style={{ cursor: "pointer" }} onClick={() => router.push("/aftercare")}>
          aftercare
        </span>

        <span
          style={{ cursor: "pointer" }}
          onClick={() => router.push("/public-pages/what-is-funder")}
        >
          what is funder?
        </span>
      </div>

      {/* RIGHT SIDE */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <button
          onClick={() => router.push("/auth/login")}
          style={{
            padding: "8px 16px",
            background: "#0070f3",
            border: "none",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          login
        </button>

        <button
          onClick={() => router.push("/auth/register")}
          style={{
            padding: "8px 16px",
            background: "#444",
            border: "none",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          register
        </button>
      </div>
    </nav>
  );
}
