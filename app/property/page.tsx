


import Link from "next/link";

export default function PropertyLanding() {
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
        property marketplace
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
        browse properties for sale or rent, connect with agents, and explore commercial
        opportunities. verified listings and real connections.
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
          href="/public-pages/property/services/buy"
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
          buy property
        </Link>

        <Link
          href="/public-pages/property/services/sell"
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
          sell property
        </Link>

        <Link
          href="/public-pages/property/services/rent"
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
          rent property
        </Link>

        <Link
          href="/commercial-property"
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
          commercial property
        </Link>

        <Link
          href="/public-pages/property/contact"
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
          contact property team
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
