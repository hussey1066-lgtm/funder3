"use client";
"use client";



import { useState } from "react";

export default function SellerStep1() {
  const [type, setType] = useState("");

  function next() {
    localStorage.setItem("sellerType", type);
    window.location.href = "/sell/onboarding/step-2";
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>About You</h1>
      <p>Tell us who is creating this listing.</p>

      <label>Are you a private individual or a limited company?</label>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">Select...</option>
        <option value="individual">Private Individual</option>
        <option value="company">Limited Company</option>
      </select>

      {type === "individual" && (
        <>
          <h2 style={{ marginTop: "30px" }}>Your Details</h2>

          <label>Full Name</label>
          <input />

          <label>Email Address</label>
          <input type="email" />

          <label>Phone Number</label>
          <input />

          <label>Home Address</label>
          <input />

          <h2 style={{ marginTop: "30px" }}>Verification</h2>

          <label>Upload ID (Passport or Driving Licence)</label>
          <input type="file" />

          <label>Proof of Address (Utility Bill or Bank Statement)</label>
          <input type="file" />
        </>
      )}

      {type === "company" && (
        <>
          <h2 style={{ marginTop: "30px" }}>Company Details</h2>

          <label>Company Name</label>
          <input />

          <label>Company Registration Number</label>
          <input />

          <label>Director Name</label>
          <input />

          <label>Email Address</label>
          <input type="email" />

          <label>Phone Number</label>
          <input />

          <label>Registered Address</label>
          <input />

          <h2 style={{ marginTop: "30px" }}>Verification</h2>

          <label>Upload Director ID</label>
          <input type="file" />

          <label>Proof of Company Address</label>
          <input type="file" />
        </>
      )}

      {type && (
        <button
          onClick={next}
          style={{ marginTop: "30px", padding: "12px 20px" }}
        >
          Continue
        </button>
      )}
    </div>
  );
}
