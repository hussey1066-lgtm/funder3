"use client";
"use client";
"use client";



import { useRouter } from "next/navigation";
import { useState } from "react";

export default function BusinessStep1() {
  const router = useRouter();

  const [form, setForm] = useState({
    businessName: "",
    registrationNumber: "",
    businessType: "",
    tradingYears: "",
    website: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    router.push("/applications/business/step-2");
  };

  const handleBack = () => {
    router.push("/applications/start");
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
        step 1 — your business details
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
            business name
          </label>
          <input
            name="businessName"
            value={form.businessName}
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
            registration number
          </label>
          <input
            name="registrationNumber"
            value={form.registrationNumber}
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
            business type
          </label>
          <select
            name="businessType"
            value={form.businessType}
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
          >
            <option value="">select type</option>
            <option value="sole trader">sole trader</option>
            <option value="partnership">partnership</option>
            <option value="limited company">limited company</option>
            <option value="non-profit">non-profit</option>
          </select>
        </div>

        <div>
          <label style={{ fontSize: "14px", textTransform: "lowercase" }}>
            years trading
          </label>
          <input
            name="tradingYears"
            value={form.tradingYears}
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
            website (optional)
          </label>
          <input
            name="website"
            value={form.website}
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
          continue to step 2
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
