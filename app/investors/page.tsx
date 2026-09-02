


import Link from "next/link";

export default function InvestorsLanding() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "white",
        padding: "50px 20px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          marginBottom: "20px",
          textAlign: "center",
          textTransform: "lowercase",
        }}
      >
        investors
      </h1>

      <p
        style={{
          fontSize: "16px",
          marginBottom: "40px",
          textAlign: "center",
          maxWidth: "600px",
          marginLeft: "auto",
          marginRight: "auto",
          textTransform: "lowercase",
        }}
      >
        explore investment opportunities, connect with businesses, and manage your
        investor profile. this is your main investor dashboard entry point.
      </p>

      <div
        style={{
          maxWidth: "500px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <Link
          href="/investors/opportunities"
          style={{
            padding: "20px",
            background: "#111",
            borderRadius: "8px",
            border: "1px solid #333",
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
            textTransform: "lowercase",
          }}
        >
          🔍 view investment opportunities
        </Link>

        <Link
          href="/investors/applications"
          style={{
            padding: "20px",
            background: "#111",
            borderRadius: "8px",
            border: "1px solid #333",
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
            textTransform: "lowercase",
          }}
        >
          📄 your investment applications
        </Link>

        <Link
          href="/investors/messages"
          style={{
            padding: "20px",
            background: "#111",
            borderRadius: "8px",
            border: "1px solid #333",
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
            textTransform: "lowercase",
          }}
        >
          💬 messages from businesses
        </Link>

        <Link
          href="/investors/profile"
          style={{
            padding: "20px",
            background: "#111",
            borderRadius: "8px",
            border: "1px solid #333",
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
            textTransform: "lowercase",
          }}
        >
          👤 investor profile & settings
        </Link>
      </div>

      <p
        style={{
          marginTop: "50px",
          textAlign: "center",
          fontSize: "14px",
          opacity: 0.8,
          textTransform: "lowercase",
        }}
      >
        if you need help, message or call us anytime.
      </p>
    </div>
  );
}
