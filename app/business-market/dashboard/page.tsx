


import Link from "next/link";

export default function BusinessDashboardPage() {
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
        business dashboard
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
        manage your business listings, valuations, due diligence and broker support.
        access all tools and services in one place.
      </p>

      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "25px",
        }}
      >
        {/* my listings */}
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
            my listings
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            view, edit or manage your active business listings.
          </p>

          <Link
            href="/business-market/services/sell"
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
            manage listings
          </Link>
        </div>

        {/* buy businesses */}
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
            buy a business
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            browse verified businesses for sale across multiple sectors.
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
            browse businesses
          </Link>
        </div>

        {/* valuation */}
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
            business valuation
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            get a professional valuation using financials, sector multiples and
            ai‑assisted scoring.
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
            start valuation
          </Link>
        </div>

        {/* due diligence */}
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
            due diligence
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            verify financials, operations and legal compliance before buying.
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

        {/* broker support */}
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
            broker support
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            get help from verified brokers for buying, selling or valuation.
          </p>

          <Link
            href="/business-market/services/broker-support"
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
            broker support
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
            contact business team
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            ask questions or request support from our specialists.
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
