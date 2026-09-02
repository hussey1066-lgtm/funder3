"use client";
"use client";



import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PersonalStep4() {
  const router = useRouter();

  const [form, setForm] = useState({
    rentOrMortgage: "",
    utilities: "",
    loans: "",
    creditCards: "",
    otherExpenses: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    router.push("/applications/personal/step-5");
  };

  const handleBack = () => {
    router.push("/applications/personal/step-3");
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
        step 4 — your monthly expenses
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
            rent or mortgage
          </label>
          <input
            name="rentOrMortgage"
            value={form.rentOrMortgage}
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
            utilities (gas, electric, water)
          </label>
          <input
            name="utilities"
            value={form.utilities}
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
            existing loans
          </label>
          <input
            name="loans"
            value={form.loans}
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
            credit card payments
          </label>
          <input
            name="creditCards"
            value={form.creditCards}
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
            other monthly expenses
          </label>
          <input
            name="otherExpenses"
            value={form.otherExpenses}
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
          continue to step 5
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
