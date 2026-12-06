import Link from "next/link";

export default function ProviderProfilePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "#fff",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <h1>FAST BRIDGING FINANCE</h1>

        <p>Property Finance From £50k - £15m</p>

        <div
          style={{
            background: "#111827",
            border: "1px solid #334155",
            borderRadius: "16px",
            padding: "24px",
            marginTop: "20px",
          }}
        >
          <h2>About Us</h2>

          <p>
            Specialist UK lender providing
            bridging, development and commercial
            funding solutions.
          </p>
        </div>

        <div
          style={{
            marginTop: "24px",
          }}
        >
          <Link
            href="/andy"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "56px",
              borderRadius: "14px",
              background: "#16a34a",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            Start Application
          </Link>
        </div>
      </div>
    </main>
  );
}
