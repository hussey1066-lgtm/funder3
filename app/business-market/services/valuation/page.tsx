


import Link from "next/link";

export default function BusinessValuationPage() {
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
        business valuation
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
        get a professional valuation for your business. our valuation model combines
        financials, sector multiples, market data and ai‑assisted scoring to give you
        a clear, accurate estimate.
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
        {/* how valuation works */}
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
            how valuation works
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "15px" }}>
            our valuation engine uses:
          </p>

          <ul
            style={{
              fontSize: "14px",
              opacity: 0.9,
              marginBottom: "20px",
              paddingLeft: "20px",
              textTransform: "lowercase",
            }}
          >
            <li>financial inputs (revenue, profit, ebitda)</li>
            <li>sector multiples</li>
            <li>market comparables</li>
            <li>operational strength</li>
            <li>ai‑assisted risk & growth scoring</li>
          </ul>

          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            this produces an estimated value, valuation range and confidence score.
          </p>
        </div>

        {/* request valuation */}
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
            request valuation
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            submit your business details and receive a full valuation report.
          </p>

          <Link
            href="/applications/business"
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
            start valuation
          </Link>
        </div>

        {/* valuation benefits */}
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
            why get a valuation?
          </h2>

          <ul
            style={{
              fontSize: "14px",
              opacity: 0.9,
              marginBottom: "20px",
              paddingLeft: "20px",
              textTransform: "lowercase",
            }}
          >
            <li>understand your business value</li>
            <li>prepare for selling or raising investment</li>
            <li>benchmark against competitors</li>
            <li>identify strengths and weaknesses</li>
            <li>get a verified valuation for buyers</li>
          </ul>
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
            contact business team
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            ask questions or request support with valuations or selling.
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
