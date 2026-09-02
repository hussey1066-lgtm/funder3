


import Link from "next/link";

export default function BusinessOffersPage() {
  const offers = [
    {
      id: 1,
      listing: "ai tech startup",
      amount: "£240,000",
      status: "pending",
      link: "/businesses-for-sale/1",
      time: "2 hours ago",
    },
    {
      id: 2,
      listing: "ecommerce brand",
      amount: "£110,000",
      status: "counter-offer",
      link: "/businesses-for-sale/2",
      time: "yesterday",
    },
    {
      id: 3,
      listing: "café & bakery",
      amount: "£80,000",
      status: "accepted",
      link: "/businesses-for-sale/3",
      time: "3 days ago",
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
        offers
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
        view offers you've received or sent for business listings. manage negotiations,
        counter‑offers and accepted deals.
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
        {offers.map((o) => (
          <div
            key={o.id}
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
              {o.listing}
            </h2>

            <p
              style={{
                fontSize: "14px",
                opacity: 0.9,
                marginBottom: "10px",
                textTransform: "lowercase",
              }}
            >
              offer amount: {o.amount}
            </p>

            <p
              style={{
                fontSize: "14px",
                opacity: 0.7,
                marginBottom: "20px",
                textTransform: "lowercase",
              }}
            >
              status: {o.status}
            </p>

            <Link
              href={o.link}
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

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "15px",
              }}
            >
              <button
                style={{
                  flex: 1,
                  padding: "12px",
                  background: "#222",
                  border: "1px solid #444",
                  borderRadius: "6px",
                  color: "white",
                  cursor: "pointer",
                  textTransform: "lowercase",
                  fontSize: "14px",
                }}
              >
                accept
              </button>

              <button
                style={{
                  flex: 1,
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
                counter
              </button>

              <button
                style={{
                  flex: 1,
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
                decline
              </button>
            </div>

            <p
              style={{
                fontSize: "12px",
                opacity: 0.6,
                marginTop: "15px",
                textTransform: "lowercase",
              }}
            >
              {o.time}
            </p>
          </div>
        ))}
      </div>

      <a
        href="/business-market/dashboard"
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
