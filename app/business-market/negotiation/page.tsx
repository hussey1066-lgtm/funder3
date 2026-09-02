


import Link from "next/link";

export default function BusinessNegotiationDashboard() {
  const negotiations = [
    {
      id: 1,
      listing: "ai tech startup",
      buyer: "john doe",
      lastOffer: "£240,000",
      status: "active",
      updated: "2 hours ago",
    },
    {
      id: 2,
      listing: "ecommerce brand",
      buyer: "sarah lee",
      lastOffer: "£110,000",
      status: "counter-offer",
      updated: "yesterday",
    },
    {
      id: 3,
      listing: "café & bakery",
      buyer: "michael brown",
      lastOffer: "£80,000",
      status: "accepted",
      updated: "3 days ago",
    },
  ];

  const getColor = (status: string) => {
    switch (status) {
      case "active":
        return "#0f0";
      case "counter-offer":
        return "#ffa500";
      case "accepted":
        return "#00bfff";
      case "declined":
        return "#f00";
      default:
        return "#444";
    }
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
        negotiation dashboard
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
        manage all active negotiations, review offer history, send counter‑offers and
        track deal progress.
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
        {negotiations.map((n) => (
          <div
            key={n.id}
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
              {n.listing}
            </h2>

            <p
              style={{
                fontSize: "14px",
                opacity: 0.9,
                marginBottom: "8px",
                textTransform: "lowercase",
              }}
            >
              buyer: {n.buyer}
            </p>

            <p
              style={{
                fontSize: "14px",
                opacity: 0.9,
                marginBottom: "8px",
                textTransform: "lowercase",
              }}
            >
              last offer: {n.lastOffer}
            </p>

            <span
              style={{
                display: "inline-block",
                padding: "6px 12px",
                borderRadius: "6px",
                background: "#000",
                border: `1px solid ${getColor(n.status)}`,
                color: getColor(n.status),
                fontSize: "13px",
                textTransform: "lowercase",
                marginBottom: "20px",
              }}
            >
              {n.status}
            </span>

            <Link
              href={`/business-market/offers/${n.id}/negotiation`}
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
              open negotiation
            </Link>

            <p
              style={{
                fontSize: "12px",
                opacity: 0.6,
                marginTop: "10px",
                textTransform: "lowercase",
              }}
            >
              updated {n.updated}
            </p>
          </div>
        ))}
      </div>

      <a
        href="/business-market/offers"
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
        go to offers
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
