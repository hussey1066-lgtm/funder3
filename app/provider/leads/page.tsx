export default function ProviderLeadsPage() {
  const leads = [
    {
      id: 1,
      name: "John Smith",
      loan: "£250,000",
      purpose: "Bridging Finance",
      status: "New",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      loan: "£1,200,000",
      purpose: "Development Finance",
      status: "In Progress",
    },
    {
      id: 3,
      name: "Michael Brown",
      loan: "£500,000",
      purpose: "Commercial Finance",
      status: "Application Sent",
    },
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#020617,#07153d,#020617)",
        color: "#fff",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h1>Lead Management</h1>

        <p
          style={{
            color: "#94a3b8",
            marginBottom: "30px",
          }}
        >
          Manage incoming enquiries and
          funding applications.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <StatCard
            title="New Leads"
            value="8"
          />

          <StatCard
            title="In Progress"
            value="5"
          />

          <StatCard
            title="Applications"
            value="3"
          />

          <StatCard
            title="Completed"
            value="12"
          />
        </div>

<div
  style={{
    display: "grid",
    gridTemplateColumns:
     "repeat(auto-fit,minmax(450px,1fr))",
    gap: "16px",
  }}
>
          {leads.map((lead) => (
            <div
              key={lead.id}
              style={{
                background: "#111827",
                border:
                  "1px solid #334155",
                borderRadius: "16px",
                padding: "20px",
              }}
            >
              <h3
                style={{
                  marginTop: 0,
                }}
              >
                {lead.name}
              </h3>

              <p>
                <strong>
                  Funding Required:
                </strong>{" "}
                {lead.loan}
              </p>

              <p>
                <strong>
                  Purpose:
                </strong>{" "}
                {lead.purpose}
              </p>

              <p>
                <strong>
                  Status:
                </strong>{" "}
                {lead.status}
              </p>

              <button
                style={{
                  background:
                    "#16a34a",
                  border: "none",
                  color: "#fff",
                  padding:
                    "10px 16px",
                  borderRadius:
                    "10px",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                View Lead
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div
      style={{
        background: "#111827",
        border:
          "1px solid #334155",
        borderRadius: "16px",
        padding: "24px",
      }}
    >
      <div
        style={{
          color: "#94a3b8",
          marginBottom: "8px",
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontSize: "28px",
          fontWeight: 700,
        }}
      >
        {value}
      </div>
    </div>
  );
}
