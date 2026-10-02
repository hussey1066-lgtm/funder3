"use client";

export default function AgentsOnboarding() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        Agent Onboarding
      </h1>

      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Register as a professional agent to offer your services on Funder.
      </p>

      <form style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "400px" }}>
        <input placeholder="Full Name" style={input} />
        <input placeholder="Email" style={input} />
        <input placeholder="Phone Number" style={input} />
        <input placeholder="Specialty" style={input} />

        <button style={btn}>Submit Application</button>
      </form>
    </div>
  );
}

const input = {
  padding: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "16px"
};

const btn = {
  padding: "14px 20px",
  backgroundColor: "#0A3A6B",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "16px",
  marginTop: "10px"
};
