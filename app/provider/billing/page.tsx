export default function ProviderBillingPage() {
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
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <h1>Billing</h1>

        <div
          style={{
            background: "#111827",
            border: "1px solid #334155",
            borderRadius: "16px",
            padding: "24px",
            marginTop: "24px",
          }}
        >
          <h2>Current Plan</h2>

          <p>
            Professional £9.99 / month
          </p>

          <p>
            Status: Active
          </p>

          <p>
            Next Billing Date:
            10 December 2026
          </p>
        </div>

        <div
          style={{
            background: "#111827",
            border: "1px solid #334155",
            borderRadius: "16px",
            padding: "24px",
            marginTop: "20px",
          }}
        >
          <h2>Upgrade</h2>

          <p>
            Upgrade to Premium
            £29.99/month
          </p>

          <button
            style={{
              background: "#16a34a",
              color: "#fff",
              border: "none",
              padding: "12px 18px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: 700,
            }}
          >
            Upgrade Plan
          </button>
        </div>
      </div>
    </main>
  );
}
