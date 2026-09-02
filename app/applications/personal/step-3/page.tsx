"use client";
"use client";



import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PersonalStep3() {
  const router = useRouter();

  const [form, setForm] = useState({
    employmentStatus: "",
    employerName: "",
    monthlyIncome: "",
    otherIncome: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    router.push("/applications/personal/step-4");
  };

  const handleBack = () => {
    router.push("/applications/personal/step-2");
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
        personal loan application
      </h1>
      <p style={{ fontSize: "16px", marginBottom: "30px", textAlign: "center" }}>
        step 3 — your employment and income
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
            employment status
          </label>
          <select
            name="employmentStatus"
            value={form.employmentStatus}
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
            <option value="">select your status</option>
            <option value="employed">employed</option>
            <option value="self-employed">self-employed</option>
            <option value="unemployed">unemployed</option>
            <option value="student">student</option>
            <option value="retired">retired</option>
          </select>
        </div>

        <div>
          <label style={{ fontSize: "14px", textTransform: "lowercase" }}>
            employer name (if applicable)
          </label>
          <input
            name="employerName"
            value={form.employerName}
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
            monthly income (after tax)
          </label>
          <input
            name="monthlyIncome"
            value={form.monthlyIncome}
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
            other monthly income (optional)
          </label>
          <input
            name="otherIncome"
            value={form.otherIncome}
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

