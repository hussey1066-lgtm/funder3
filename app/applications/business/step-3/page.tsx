"use client";
"use client";



import { useRouter } from "next/navigation";
import { useState } from "react";

export default function BusinessStep3() {
  const router = useRouter();

  const [form, setForm] = useState({
    ownerName: "",
    ownerEmail: "",
    ownerPhone: "",
    ownershipPercentage: "",
    numberOfOwners: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    router.push("/applications/business/step-4");
  };

  const handleBack = () => {
    router.push("/applications/business/step-2");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "white",
        padding: "40px 20px",
        boxSizing: "border-box",
      }}
    >
      <h1 style={{ fontSize: "26px", marginBottom: "10px", textAlign: "center" }}>
        business loan application
      </h1>
      <p style={{ fontSize: "16px", marginBottom: "30px", textAlign: "center" }}>
        step 3 — ownership and contact details
      </p>

      <div
        style={{
          maxWidth: "420px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <div>
          <label style={{ fontSize: "14px", textTransform: "lowercase" }}>
            main owner full name
          </label>
          <input
            name="ownerName"
            value={form.ownerName}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "6px",
              borderRadius: "6px",
              border: "1px solid #333",
              background: "#111",
              color: "white",
              textTransform: "lowercase",
            }}
          />
        </div>

        <div>
          <label style={{ fontSize: "14px", textTransform: "lowercase" }}>
            owner email address
          </label>
          <input
            name="ownerEmail"
            value={form.ownerEmail}
            onChange={handleChange}
            type="email"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "6px",
              borderRadius: "6px",
              border: "1px solid #333",
              background: "#111",
              color: "white",
              textTransform: "lowercase",
            }}
          />
        </div>

        <div>
          <label style={{ fontSize: "14px", textTransform: "lowercase" }}>
            owner phone number
          </label>
          <input
            name="ownerPhone"
            value={form.ownerPhone}
            onChange={handleChange}
            type="tel"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "6px",
              borderRadius: "6px",
              border: "1px solid #333",
              background: "#111",
              color: "white",
              textTransform: "lowercase",
            }}
          />
        </div>

        <div>
          <label style={{ fontSize: "14px", textTransform: "lowercase" }}>
            ownership percentage
          </label>
          <input
            name="ownershipPercentage"
            value={form.ownershipPercentage}
            onChange={handleChange}
            type="number"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "6px",
              borderRadius: "6px",
              border: "1px solid #333",
              background: "#111",
              color: "white",
              textTransform: "lowercase",
            }}
          />
        </div>

        <div>
          <label style={{ fontSize: "14px", textTransform: "lowercase" }}>
            number of owners
          </label>
          <input
            name="numberOfOwners"
            value={form.numberOfOwners}
            onChange={handleChange}
            type="number"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "6px",
              borderRadius: "6px",
              border: "1px solid #333",
              background: "#111",
              color: "white",
              textTransform: "lowercase",
            }}
          />
        </div>

        <button
          onClick={handleNext}
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "20px",
            background: "#222",
            border: "1px solid #444",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
            textTransform: "lowercase",
            fontSize: "16px",
          }}
        >
          continue to step 4
        </button>

        <button
          onClick={handleBack}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "10px",
            background: "#111",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
            textTransform: "lowercase",
            fontSize: "14px",
          }}
        >
          go back
        </button>
      </div>

      <p style={{ marginTop: "40px", textAlign: "center", fontSize: "14px" }}>
        if you need help, message or call us anytime.
      </p>
    </div>
  );
}
