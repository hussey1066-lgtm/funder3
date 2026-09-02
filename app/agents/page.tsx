


import Link from "next/link";

export default function AgentsLanding() {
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
        agents & professionals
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
        find brokers, accountants, lawyers, insurance specialists and consultants.
        connect with trusted professionals for business support.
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
          href="/agents/services/brokers"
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
          brokers
        </Link>

        <Link
          href="/agents/services/accountants"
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
          accountants
        </Link>

        <Link
          href="/agents/services/lawyers"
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
          lawyers
        </Link>

        <Link
          href="/agents/services/insurance"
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
          insurance specialists
        </Link>

        <Link
          href="/agents/services/consultants"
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
          consultants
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
