


export default function BusinessComplianceChecklistPage() {
  const checklist = [
    { id: 1, label: "company registration documents", done: false },
    { id: 2, label: "financial statements (last 3 years)", done: false },
    { id: 3, label: "tax filings & clearance", done: false },
    { id: 4, label: "employee contracts & hr compliance", done: false },
    { id: 5, label: "supplier & customer agreements", done: false },
    { id: 6, label: "intellectual property documents", done: false },
    { id: 7, label: "legal compliance & licenses", done: false },
    { id: 8, label: "operational manuals & processes", done: false },
    { id: 9, label: "risk disclosures & red‑flag notes", done: false },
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
        compliance checklist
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
        complete all compliance items before listing or selling your business. this
        ensures transparency, reduces risk and speeds up due diligence.
      </p>

      <div
        style={{
          maxWidth: "650px",
          margin: "0 auto",
          background: "#111",
          padding: "30px",
          borderRadius: "8px",
          border: "1px solid #333",
        }}
      >
        {checklist.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "15px 0",
              borderBottom: "1px solid #222",
            }}
          >
            <span
              style={{
                fontSize: "15px",
                textTransform: "lowercase",
                opacity: 0.9,
              }}
            >
              {item.label}
            </span>

            <span
              style={{
                width: "20px",
                height: "20px",
                borderRadius: "4px",
                border: "1px solid #444",
                background: item.done ? "#0f0" : "#000",
              }}
            ></span>
          </div>
        ))}

        <a
          href="/business-market/documents"
          style={{
            display: "block",
            marginTop: "30px",
            padding: "14px",
            background: "#222",
            border: "1px solid #444",
            borderRadius: "6px",
            color: "white",
            textAlign: "center",
            textDecoration: "none",
            cursor: "pointer",
            textTransform: "lowercase",
            fontSize: "16px",
          }}
        >
          upload documents
        </a>

        <a
          href="/business-market/dashboard"
          style={{
            display: "block",
            marginTop: "12px",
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
