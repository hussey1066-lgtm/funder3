


import Link from "next/link";

export default function BusinessMarketLanding() {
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
        business marketplace
      </h1>

      <p
        style={{
          fontSize: "16px",
          marginBottom: "40px",
          textAlign: "center",
          maxWidth: "650px",
          marginLeft: "auto",
          marginRight: "auto",
          textTransform: "lowercase",
        }}
      >
        buy or sell a business, get valuations, due diligence support and connect with
        verified brokers. explore opportunities or list your business today.
      </p>

      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "25px",
        }}
      >
        {/* buy */}
        <Link
          href="/business-market/services/buy"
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
          buy a business
        </Link>

        {/* sell */}
        <Link
          href="/business-market/services/sell"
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
          sell a business
        </Link>

        {/* valuation */}
        <Link
          href="/business-market/services/valuation"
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
          business valuation
        </Link>

        {/* due diligence */}
        <Link
          href="/business-market/services/due-diligence"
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
          due diligence
        </Link>

        {/* broker support */}
        <Link
          href="/business-market/services/broker-support"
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
          broker support
        </Link>

        {/* contact */}
        <Link
          href="/business-market/contact"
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
          contact business team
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
