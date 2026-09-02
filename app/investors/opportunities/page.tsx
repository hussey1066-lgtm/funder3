


export default function InvestorOpportunities() {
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
        investment opportunities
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
        browse businesses currently seeking investment. each opportunity includes
        funding requirements, business details, and expected returns.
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
        {/* opportunity 1 */}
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
            ai tech startup — seeking £250k
          </h2>
          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "10px" }}>
            building an advanced automation platform for small businesses. early
            traction with 1,200 users.
          </p>
          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            expected investor return: 12–18% yearly
          </p>

          <a
            href="/investors/opportunities/1"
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
            view details
          </a>
        </div>

        {/* opportunity 2 */}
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
            manufacturing expansion — seeking £500k
          </h2>
          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "10px" }}>
            established manufacturer expanding into european markets. profitable
            for 6+ years.
          </p>
          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            expected investor return: 10–14% yearly
          </p>

          <a
            href="/investors/opportunities/2"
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
            view details
          </a>
        </div>

        {/* opportunity 3 */}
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
            retail brand expansion — seeking £150k
          </h2>
          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "10px" }}>
            growing retail brand launching a new product line. strong online
            presence and repeat customers.
          </p>
          <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "20px" }}>
            expected investor return: 8–12% yearly
          </p>

          <a
            href="/investors/opportunities/3"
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
            view details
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
