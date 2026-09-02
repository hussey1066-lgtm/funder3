


import Link from "next/link";

export default function ResidentialPropertyPage() {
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
        residential properties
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
        browse verified residential listings including houses, apartments, new builds
        and investment homes. connect with agents or request viewings.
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
        {/* listing 1 */}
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
            3‑bedroom detached house — £320,000
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            located in a quiet residential area. large garden, driveway, modern
            interior and close to schools.
          </p>

          <p
            style={{
              fontSize: "13px",
              opacity: 0.7,
              marginTop: "10px",
              textTransform: "lowercase",
            }}
          >
            location: manchester
          </p>

          <Link
            href="/public-pages/property/residential/1"
            style={{
              display: "inline-block",
              marginTop: "20px",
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
            view details
          </Link>
        </div>

        {/* listing 2 */}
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
            modern 2‑bedroom apartment — £210,000
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            open‑plan living, balcony, secure parking and excellent transport links.
          </p>

          <p
            style={{
              fontSize: "13px",
              opacity: 0.7,
              marginTop: "10px",
              textTransform: "lowercase",
            }}
          >
            location: birmingham
          </p>

          <Link
            href="/public-pages/property/residential/2"
            style={{
              display: "inline-block",
              marginTop: "20px",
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
            view details
          </Link>
        </div>

        {/* listing 3 */}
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
            new build townhouse — £275,000
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            energy‑efficient home with modern fixtures, private parking and nearby
            shopping centres.
          </p>

          <p
            style={{
              fontSize: "13px",
              opacity: 0.7,
              marginTop: "10px",
              textTransform: "lowercase",
            }}
          >
            location: leeds
          </p>

          <Link
            href="/public-pages/property/residential/3"
            style={{
              display: "inline-block",
              marginTop: "20px",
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
            view details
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
