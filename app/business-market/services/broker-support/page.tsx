


import Link from "next/link";

export default function BusinessBrokerSupportPage() {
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
        broker support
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
        connect with verified business brokers for buying, selling, valuation,
        negotiation and due diligence support. brokers help streamline the entire
        transaction process.
      </p>

      <div
        style={{
          maxWidth: "650px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "25px",
        }}
      >
        {/* buying support */}
        <div
          style={{
            background: "#111",
            padding: "25px",
            borderRadius: "8px",
            border: "1px solid #333",
          }}
        >
          <h2
            style={{
              fontSize: "20px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            buying support
          </h2>

          <p
            style={{
              fontSize: "14px",
              opacity: 0.9,
              marginBottom: "20px",
              textTransform: "lowercase",
            }}
          >
            brokers help you find the right business, negotiate pricing, review
            financials and manage due diligence.
          </p>

          <Link
            href="/business-market/services/buy"
            style={{
              display: "inline-block",
              padding: "12px 18px",
              background: "#222",
              borderRadius: "6px",
              border: "1px solid #444",
              color: "white",
              textDecoration: "none",
              textTransform: "lowercase",
              fontSize: "14px",
            }}
          >
            browse businesses for sale
          </Link>
        </div>

        {/* selling support */}
        <div
          style={{
            background: "#111",
            padding: "25px",
            borderRadius: "8px",
            border: "1px solid #333",
          }}
        >
          <h2
            style={{
              fontSize: "20px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            selling support
          </h2>

          <p
            style={{
              fontSize: "14px",
              opacity: 0.9,
              marginBottom: "20px",
              textTransform: "lowercase",
            }}
          >
            brokers help prepare your business for sale, manage listings, negotiate
            offers and handle buyer communication.
          </p>

          <Link
            href="/business-market/services/sell/create"
            style={{
              display: "inline-block",
              padding: "12px 18px",
              background: "#222",
              borderRadius: "6px",
              border: "1px solid #444",
              color: "white",
              textDecoration: "none",
              textTransform: "lowercase",
              fontSize: "14px",
            }}
          >
            create business listing
          </Link>
        </div>

        {/* valuation support */}
        <div
          style={{
            background: "#111",
            padding: "25px",
            borderRadius: "8px",
            border: "1px solid #333",
          }}
        >
          <h2
            style={{
              fontSize: "20px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            valuation support
          </h2>

          <p
            style={{
              fontSize: "14px",
              opacity: 0.9,
              marginBottom: "20px",
              textTransform: "lowercase",
            }}
          >
            brokers work with valuation specialists to produce accurate business
            valuations and market comparisons.
          </p>

          <Link
            href="/business-market/services/valuation"
            style={{
              display: "inline-block",
              padding: "12px 18px",
              background: "#222",
              borderRadius: "6px",
              border: "1px solid #444",
              color: "white",
              textDecoration: "none",
              textTransform: "lowercase",
              fontSize: "14px",
            }}
          >
            business valuation
          </Link>
        </div>

        {/* due diligence support */}
        <div
          style={{
            background: "#111",
            padding: "25px",
            borderRadius: "8px",
            border: "1px solid #333",
          }}
        >
          <h2
            style={{
              fontSize: "20px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            due diligence support
          </h2>

          <p
            style={{
              fontSize: "14px",
              opacity: 0.9,
              marginBottom: "20px",
              textTransform: "lowercase",
            }}
          >
            brokers coordinate financial, operational and legal due diligence to ensure
            a safe and transparent transaction.
          </p>

          <Link
            href="/business-market/services/due-diligence"
            style={{
              display: "inline-block",
              padding: "12px 18px",
              background: "#222",
              borderRadius: "6px",
              border: "1px solid #444",
              color: "white",
              textDecoration: "none",
              textTransform: "lowercase",
              fontSize: "14px",
            }}
          >
            due diligence
          </Link>
        </div>

        {/* contact */}
        <div
          style={{
            background: "#111",
            padding: "25px",
            borderRadius: "8px",
            border: "1px solid #333",
          }}
        >
          <h2
            style={{
              fontSize: "20px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            contact broker team
          </h2>

          <p
            style={{
              fontSize: "14px",
              opacity: 0.9,
              marginBottom: "20px",
              textTransform: "lowercase",
            }}
          >
            ask questions, request support or get matched with a verified broker.
          </p>

          <Link
            href="/business-market/contact"
            style={{
              display: "inline-block",
              padding: "12px 18px",
              background: "#222",
              borderRadius: "6px",
              border: "1px solid #444",
              color: "white",
              textDecoration: "none",
              textTransform: "lowercase",
              fontSize: "14px",
            }}
          >
            contact team
          </Link>
        </div>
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
