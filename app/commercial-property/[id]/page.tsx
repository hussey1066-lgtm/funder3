"use client";
"use client";



import { useRouter } from "next/navigation";

export default function CommercialPropertyDetails() {
  const router = useRouter();

  const goBack = () => {
    router.push("/commercial-property");
  };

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
        commercial property details
      </h1>

      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: "#111",
          padding: "30px",
          borderRadius: "8px",
          border: "1px solid #333",
        }}
      >
        {/* title */}
        <h2
          style={{
            fontSize: "24px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          retail unit — £1,800 / month
        </h2>

        {/* location */}
        <p
          style={{
            fontSize: "15px",
            opacity: 0.9,
            marginBottom: "20px",
            textTransform: "lowercase",
          }}
        >
          location: liverpool
        </p>

        {/* description */}
        <h3
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          description
        </h3>

        <p
          style={{
            fontSize: "14px",
            opacity: 0.9,
            marginBottom: "20px",
            textTransform: "lowercase",
          }}
        >
          high‑footfall retail unit with large front windows, storage area, rear
          access and flexible layout. ideal for retail, boutique, food service or
          service‑based businesses.
        </p>

        {/* features */}
        <h3
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          key features
        </h3>

        <ul
          style={{
            fontSize: "14px",
            opacity: 0.9,
            marginBottom: "20px",
            paddingLeft: "20px",
            textTransform: "lowercase",
          }}
        >
          <li>large shopfront windows</li>
          <li>high pedestrian traffic</li>
          <li>rear loading access</li>
          <li>storage room</li>
          <li>flexible interior layout</li>
        </ul>

        {/* contact */}
        <h3
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          contact agent
        </h3>

        <p
          style={{
            fontSize: "14px",
            opacity: 0.9,
            marginBottom: "20px",
            textTransform: "lowercase",
          }}
        >
          for viewings or questions, contact our commercial property team.
        </p>

        <a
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
            marginBottom: "25px",
          }}
        >
          contact property team
        </a>

        {/* back */}
        <button
          onClick={goBack}
          style={{
            width: "100%",
            padding: "12px",
            background: "#111",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
            textTransform: "lowercase",
            fontSize: "14px",
          }}
        >
          go back
        </button>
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
