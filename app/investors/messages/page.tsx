"use client";
"use client";



import { useRouter } from "next/navigation";

export default function InvestorMessages() {
  const router = useRouter();

  const openMessage = (id: number) => {
    router.push(`/investors/messages/${id}`);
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
        messages from businesses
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
        view messages sent by businesses regarding your investment applications.
        updates, requests, and responses appear here.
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
        {/* message 1 */}
        <div
          style={{
            background: "#111",
            padding: "20px",
            borderRadius: "8px",
            border: "1px solid #333",
            cursor: "pointer",
          }}
          onClick={() => openMessage(1)}
        >
          <h2
            style={{
              fontSize: "20px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            ai tech startup
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            “thank you for your investment offer. we would like to request additional
            financial documents.”
          </p>

          <p
            style={{
              fontSize: "13px",
              opacity: 0.7,
              marginTop: "10px",
              textTransform: "lowercase",
            }}
          >
            received: 18 july 2026
          </p>
        </div>

        {/* message 2 */}
        <div
          style={{
            background: "#111",
            padding: "20px",
            borderRadius: "8px",
            border: "1px solid #333",
            cursor: "pointer",
          }}
          onClick={() => openMessage(2)}
        >
          <h2
            style={{
              fontSize: "20px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            manufacturing expansion
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            “your application is being reviewed. we will update you within 48 hours.”
          </p>

          <p
            style={{
              fontSize: "13px",
              opacity: 0.7,
              marginTop: "10px",
              textTransform: "lowercase",
            }}
          >
            received: 16 july 2026
          </p>
        </div>

        {/* message 3 */}
        <div
          style={{
            background: "#111",
            padding: "20px",
            borderRadius: "8px",
            border: "1px solid #333",
            cursor: "pointer",
          }}
          onClick={() => openMessage(3)}
        >
          <h2
            style={{
              fontSize: "20px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            retail brand expansion
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            “your investment has been accepted. we will send the agreement shortly.”
          </p>

          <p
            style={{
              fontSize: "13px",
              opacity: 0.7,
              marginTop: "10px",
              textTransform: "lowercase",
            }}
          >
            received: 12 july 2026
          </p>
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
