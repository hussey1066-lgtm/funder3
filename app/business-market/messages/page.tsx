


import Link from "next/link";
import businessMessages from "@/data/businessMessages.json"; // demo-mode messages
import investors from "@/data/investors.json";

export default function BusinessMessagingInbox() {
  const businessEmail = "founder@example.com"; // demo logged-in business

  const myThreads = businessMessages.filter(
    (msg) => msg.businessEmail === businessEmail
  );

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
        messages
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
        view conversations with investors, brokers or buyers. reply, continue
        discussions and manage communication.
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
        {myThreads.length === 0 && (
          <p
            style={{
              textAlign: "center",
              opacity: 0.7,
              textTransform: "lowercase",
            }}
          >
            no messages yet.
          </p>
        )}

        {myThreads.map((thread) => {
          const investor = investors.find((i) => i.id === thread.investorId);

          return (
            <div
              key={thread.id}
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
                {investor?.name || "investor"}
              </h2>

              <p
                style={{
                  fontSize: "14px",
                  opacity: 0.9,
                  marginBottom: "10px",
                  textTransform: "lowercase",
                }}
              >
                last message: {thread.lastMessage}
              </p>

              <p
                style={{
                  fontSize: "12px",
                  opacity: 0.6,
                  marginBottom: "20px",
                  textTransform: "lowercase",
                }}
              >
                {thread.date}
              </p>

              <Link
                href={`/business-market/messages/${thread.id}`}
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
                open conversation
              </Link>
            </div>
          );
        })}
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
