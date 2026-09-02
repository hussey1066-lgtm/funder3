


import Link from "next/link";

export default function BusinessDueDiligencePage() {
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
        due diligence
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
        verify financials, operations, risks and legal compliance before buying a
        business. our due diligence team provides full reports, red‑flag analysis and
        sector‑specific insights.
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
        {/* financial due diligence */}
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
            financial due diligence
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
            <li>review revenue & profit history</li>
            <li>validate ebitda & cashflow</li>
            <li>check debt, liabilities & tax</li>
            <li>analyse financial risks</li>
          </ul>
        </div>

        {/* operational due diligence */}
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
            operational due diligence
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
            <li>staff structure & contracts</li>
            <li>supplier agreements</li>
            <li>customer retention & churn</li>
            <li>systems, processes & scalability</li>
          </ul>
        </div>

        {/* legal due diligence */}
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
            legal due diligence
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
            <li>company registration & compliance</li>
            <li>contracts & obligations</li>
            <li>intellectual property</li>
            <li>pending disputes or risks</li>
          </ul>
        </div>

        {/* risk scoring */}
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
            ai‑assisted risk scoring
          </h2>

          <p
            style={{
              fontSize: "14px",
              opacity: 0.9,
              marginBottom: "20px",
              textTransform: "lowercase",
            }}
          >
            our ai model analyses financial stability, operational strength, market
            conditions and sector volatility to produce a risk score and confidence
            rating.
          </p>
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
            contact due diligence team
          </h2>

          <p
            style={{
              fontSize: "14px",
              opacity: 0.9,
              marginBottom: "20px",
              textTransform: "lowercase",
            }}
          >
            request a full due diligence report or ask questions about a business
            you're reviewing.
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
