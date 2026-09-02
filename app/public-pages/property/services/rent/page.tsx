


import Link from "next/link";

export default function RentPropertyPage() {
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
        rent property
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
        browse verified rental properties. connect with agents, request viewings, and
        explore residential or commercial rental opportunities.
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
        {/* residential rentals */}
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
            residential rentals
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            houses, apartments, shared accommodation and long‑term rentals.
          </p>

          <Link
            href="/public-pages/property/rent/residential"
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
            view residential rentals
          </Link>
        </div>

        {/* commercial rentals */}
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
            commercial rentals
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            retail units, offices, warehouses and industrial spaces available for rent.
          </p>

          <Link
            href="/commercial-property"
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
            view commercial rentals
          </Link>
        </div>

        {/* agent support */}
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
            need an agent?
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            connect with verified property agents for rental support.
          </p>

          <Link
            href="/agents"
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
            view agents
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
            contact property team
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            ask questions, request viewings or get rental guidance.
          </p>

          <Link
            href="/public-pages/property/contact"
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
