


export default function InvestorApplications() {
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
        your investment applications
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
        track all applications you’ve submitted to businesses. view status updates,
        messages, and next steps.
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
        {/* application 1 */}
        <div
          style={{
            background: "#111",
            padding: "20px",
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
            ai tech startup — £25,000 offer
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            status: under review
          </p>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            submitted: 14 july 2026
          </p>

          <a
            href="/investors/applications/1"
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
            view application
          </a>
        </div>

        {/* application 2 */}
        <div
          style={{
            background: "#111",
            padding: "20px",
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
            manufacturing expansion — £50,000 offer
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            status: awaiting documents
          </p>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            submitted: 10 july 2026
          </p>

          <a
            href="/investors/applications/2"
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
            view application
          </a>
        </div>

        {/* application 3 */}
        <div
          style={{
            background: "#111",
            padding: "20px",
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
            retail brand expansion — £10,000 offer
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            status: accepted
          </p>

          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            submitted: 2 july 2026
          </p>

          <a
            href="/investors/applications/3"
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
            view application
          </a>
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
