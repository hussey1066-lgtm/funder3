"use client";
"use client";



import { useState } from "react";

export default function BuyerStep1() {
  const [buyerType, setBuyerType] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [experience, setExperience] = useState("");
  const [sectors, setSectors] = useState("");

  function next() {
    const data = {
      buyerType,
      fullName,
      email,
      phone,
      location,
      budget,
      experience,
      sectors
    };

    localStorage.setItem("buyerStep1", JSON.stringify(data));
    window.location.href = "/applications/buyer/step-2";
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Buyer Profile</h1>
      <p>Tell us who you are and what type of acquisition you're interested in.</p>

      <label>Are you an individual or a company?</label>
      <select value={buyerType} onChange={(e) => setBuyerType(e.target.value)}>
        <option value="">Select...</option>
        <option value="individual">Individual Buyer</option>
        <option value="company">Company Buyer</option>
      </select>

      <h2 style={{ marginTop: "30px" }}>Your Details</h2>

      <label>Full Name</label>
      <input value={fullName} onChange={(e) => setFullName(e.target.value)} />

      <label>Email</label>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

      <label>Phone Number</label>
      <input value={phone} onChange={(e) => setPhone(e.target.value)} />

      <label>Location</label>
      <input value={location} onChange={(e) => setLocation(e.target.value)} />

      <h2 style={{ marginTop: "30px" }}>Acquisition Preferences</h2>

      <label>Acquisition Budget (€)</label>
      <input value={budget} onChange={(e) => setBudget(e.target.value)} />

      <label>Experience Level</label>
      <select value={experience} onChange={(e) => setExperience(e.target.value)}>
        <option value="">Select...</option>
        <option value="first-time">First-time Buyer</option>
        <option value="experienced">Experienced Buyer</option>
      </select>

      <label>Preferred Sectors</label>
      <input value={sectors} onChange={(e) => setSectors(e.target.value)} />

      <button
        onClick={next}
        style={{ marginTop: "40px", padding: "12px 20px" }}
      >
        Continue to Step 2
      </button>
    </div>
  );
}
