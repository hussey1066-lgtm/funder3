export default function ProviderDashboardPage() {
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
        <h1>
          Provider Dashboard
        </h1>

        <p
          style={{
            color: "#94a3b8",
            marginBottom: "30px",
          }}
        >
          Manage your profile, leads,
          matching and subscription.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
          }}
        >
          <DashboardCard
            title="Profile"
            value="Complete"
          />

          <DashboardCard
            title="Plan"
            value="Professional £9.99"
          />

          <DashboardCard
            title="Leads"
            value="0"
          />

          <DashboardCard
            title="Matches"
            value="0"
          />

          <DashboardCard
            title="Billing"
            value="Active"
          />

          <DashboardCard
            title="Applications"
            value="0"
          />
        </div>
      </div>
    </main>
  );
}

function DashboardCard({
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
          fontSize: "24px",
          fontWeight: 700,
        }}
      >
        {value}
      </div>
    </div>
  );
}
