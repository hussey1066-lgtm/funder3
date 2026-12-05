export default function ProviderProfilePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#020617,#07153d,#020617)",
        color: "#fff",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            height: "220px",
            background:
              "linear-gradient(135deg,#1d4ed8,#020617)",
            borderBottom:
              "1px solid #334155",
          }}
        />

        <div
          style={{
            padding: "24px",
          }}
        >
          <div
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "24px",
              background: "#ffffff",
              color: "#000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              marginTop: "-70px",
              border:
                "5px solid #020617",
            }}
          >
            LOGO
          </div>

          <h1
            style={{
              marginTop: "16px",
              marginBottom: "8px",
            }}
          >
            FAST BRIDGING FINANCE
          </h1>

          <p
            style={{
              color: "#94a3b8",
              marginBottom: "16px",
            }}
          >
            Property Finance From £50k
            - £15m
          </p>

          <div
            style={{
              display: "inline-block",
              background: "#f59e0b",
              color: "#000",
              padding: "8px 14px",
              borderRadius: "999px",
              fontWeight: 700,
            }}
          >
            ★ PREMIUM PARTNER
          </div>
        </div>

        <div
          style={{
            padding: "24px",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(320px,1fr))",
            gap: "20px",
          }}
        >
          <Card title="About Us">
            Specialist UK lender providing
            bridging, development and
            commercial funding solutions.
          </Card>

          <Card title="Funding Products">
            <ul>
              <li>Bridging Finance</li>
              <li>Development Finance</li>
              <li>Commercial Finance</li>
              <li>Buy To Let</li>
            </ul>
          </Card>

          <Card title="Loan Criteria">
            <ul>
              <li>Minimum £50,000</li>
              <li>Maximum £15,000,000</li>
              <li>Up To 75% LTV</li>
            </ul>
          </Card>

          <Card title="Coverage">
            United Kingdom
          </Card>

          <Card title="Borrower Types">
            <ul>
              <li>Individuals</li>
              <li>SPVs</li>
              <li>Developers</li>
              <li>Landlords</li>
            </ul>
          </Card>

          <Card title="Contact">
            funding@company.co.uk
            <br />
            0207 1234567
          </Card>
        </div>

        <div
          style={{
            position: "sticky",
            bottom: 0,
            padding: "20px",
            background: "#111827ee",
            borderTop: "1px solid #334155",
            backdropFilter: "blur(8px)",
          }}
        >
          <button
            style={{
              width: "100%",
              height: "56px",
              border: "none",
              borderRadius: "14px",
              background: "#16a34a",
              color: "#fff",
              fontWeight: 700,
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Start Application
          </button>
        </div>
      </div>
    </main>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: "#111827",
        border: "1px solid #334155",
        borderRadius: "16px",
        padding: "24px",
      }}
    >
      <h2
        style={{
          marginTop: 0,
          marginBottom: "16px",
        }}
      >
        {title}
      </h2>

      {children}
    </div>
  );
}
