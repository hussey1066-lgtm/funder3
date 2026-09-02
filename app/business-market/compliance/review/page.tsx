


export default function BusinessComplianceReviewPage() {
  const items = [
    {
      id: 1,
      label: "company registration documents",
      status: "uploaded",
    },
    {
      id: 2,
      label: "financial statements (last 3 years)",
      status: "missing",
    },
    {
      id: 3,
      label: "tax filings & clearance",
      status: "uploaded",
    },
    {
      id: 4,
      label: "employee contracts & hr compliance",
      status: "pending review",
    },
    {
      id: 5,
      label: "supplier & customer agreements",
      status: "uploaded",
    },
    {
      id: 6,
      label: "intellectual property documents",
      status: "flagged",
    },
    {
      id: 7,
      label: "legal compliance & licenses",
      status: "uploaded",
    },
    {
      id: 8,
      label: "operational manuals & processes",
      status: "missing",
    },
    {
      id: 9,
      label: "risk disclosures & red‑flag notes",
      status: "pending review",
    },
  ];

  const getColor = (status: string) => {
    switch (status) {
      case "uploaded":
        return "#0f0";
      case "missing":
        return "#f00";
      case "pending review":
        return "#ffa500";
      case "flagged":
        return "#ff0";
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
        compliance review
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
        review the status of all compliance items. upload missing documents, resolve
        flagged items and complete pending reviews.
      </p>

      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: "#111",
          padding: "30px",
          borderRadius: "8px",
          border: "1px solid #333",
        }}
      >
        {items.map((item) => (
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
                padding: "6px 12px",
                borderRadius: "6px",
                background: "#000",
                border: `1px solid ${getColor(item.status)}`,
                color: getColor(item.status),
                fontSize: "13px",
                textTransform: "lowercase",
              }}
            >
              {item.status}
            </span>
          </div>
        ))}

        <a
          href="/business-market/compliance/upload"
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
          upload missing documents
        </a>

        <a
          href="/business-market/compliance"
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
          view checklist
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
