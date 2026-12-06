import Link from "next/link";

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
            marginBottom: "24px",
          }}
        >
          Manage your profile, leads,
          matching and subscription.
        </p>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "24px",
          }}
        >
          <Link
            href="/provider/profile"
            style={{
              background: "#1d4ed8",
              color: "#fff",
              padding: "12px 16px",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            View Profile
          </Link>

          <Link
            href="/provider/leads"
            style={{
              background: "#16a34a",
              color: "#fff",
              padding: "12px 16px",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            View Leads
          </Link>

          <Link
            href="/provider/billing"
            style={{
              background: "#f59e0b",
              color: "#000",
              padding: "12px 16px",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Billing
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
          }}
        >
          <Link
            href="/provider/profile"
            style={{
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <DashboardCard
              title="Profile"
              value="Complete"
            />
          </Link>

          <DashboardCard
            title="Plan"
            value="Professional £9.99"
          />

          <Link
            href="/provider/leads"
            style={{
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <DashboardCard
              title="Leads"
              value="3"
            />
          </Link>

          <DashboardCard
            title="Matches"
            value="0"
          />

          <Link
            href="/provider/billing"
            style={{
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <DashboardCard
              title="Billing"
              value="Active"
            />
          </Link>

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
        border: "1px solid #334155",
        borderRadius: "16px",
        padding: "24px",
        cursor: "pointer",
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
