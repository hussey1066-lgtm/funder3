


import Link from "next/link";

export default function BusinessSavedListingsPage() {
  const saved = [
    {
      id: 1,
      title: "ai tech startup",
      price: "£250,000",
      location: "london",
      link: "/businesses-for-sale/1",
      savedOn: "saved 2 days ago",
    },
    {
      id: 2,
      title: "ecommerce brand",
      price: "£120,000",
      location: "manchester",
      link: "/businesses-for-sale/2",
      savedOn: "saved yesterday",
    },
    {
      id: 3,
      title: "café & bakery",
      price: "£85,000",
      location: "leeds",
      link: "/businesses-for-sale/3",
      savedOn: "saved 3 days ago",
    },
  ];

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
        saved listings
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
        view businesses you've saved for later review. revisit listings, compare
        opportunities and continue your buying journey.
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
        {saved.map((s) => (
          <div
            key={s.id}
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
              {s.title} — {s.price}
            </h2>

            <p
              style={{
                fontSize: "14px",
                opacity: 0.9,
                marginBottom: "10px",
                textTransform: "lowercase",
              }}
            >
              location: {s.location}
            </p>

            <Link
              href={s.link}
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
                marginBottom: "10px",
              }}
            >
              view listing
            </Link>

            <button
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
                marginTop: "10px",
              }}
            >
              remove from saved
            </button>

            <p
              style={{
                fontSize: "12px",
                opacity: 0.6,
                marginTop: "15px",
                textTransform: "lowercase",
              }}
            >
              {s.savedOn}
            </p>
          </div>
        ))}
      </div>

      <a
        href="/business-market/buyer"
        style={{
          display: "block",
          width: "100%",
          maxWidth: "700px",
          margin: "40px auto 0",
          padding: "12px",
          background: "#111",
          border: "1px solid #333",
          borderRadius: "6px",
          color: "white",
          textAlign: "center",
          textDecoration: "none",
          cursor: "pointer",
          textTransform: "lowercase",
          fontSize: "14px",
        }}
      >
        go back
      </a>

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
