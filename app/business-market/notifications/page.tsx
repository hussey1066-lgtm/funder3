


import Link from "next/link";

export default function BusinessNotificationsPage() {
  const notifications = [
    {
      id: 1,
      title: "new offer received",
      message: "you received a new offer for your ai tech startup listing.",
      link: "/businesses-for-sale/1",
      time: "2 hours ago",
    },
    {
      id: 2,
      title: "valuation report ready",
      message: "your business valuation report is now available.",
      link: "/business-market/services/valuation",
      time: "yesterday",
    },
    {
      id: 3,
      title: "due diligence update",
      message: "your due diligence review has been updated with new findings.",
      link: "/business-market/services/due-diligence",
      time: "2 days ago",
    },
    {
      id: 4,
      title: "broker message",
      message: "a broker sent you a message regarding your listing.",
      link: "/business-market/services/broker-support",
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
        notifications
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
        view updates about listings, offers, valuations, due diligence and broker
        communication.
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
        {notifications.map((n) => (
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
              {n.title}
            </h2>

            <p
              style={{
                fontSize: "14px",
                opacity: 0.9,
                marginBottom: "15px",
                textTransform: "lowercase",
              }}
            >
              {n.message}
            </p>

            <Link
              href={n.link}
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
              open
            </Link>

            <p
              style={{
                fontSize: "12px",
                opacity: 0.6,
                marginTop: "10px",
                textTransform: "lowercase",
              }}
            >
              {n.time}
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
