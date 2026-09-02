"use client";
"use client";



import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BusinessBuyerProfilePage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "john doe",
    email: "john@example.com",
    phone: "+44 7123 456789",
    location: "london",
    sectors: "technology, ecommerce, food",
    budget: "£300,000",
  });

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const saveProfile = () => {
    router.push("/business-market/buyer");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "white",
        padding: "50px 20px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          marginBottom: "20px",
          textAlign: "center",
          textTransform: "lowercase",
        }}
      >
        buyer profile
      </h1>

      <p
        style={{
          fontSize: "16px",
          marginBottom: "40px",
          textAlign: "center",
          maxWidth: "650px",
          marginLeft: "auto",
          marginRight: "auto",
          textTransform: "lowercase",
        }}
      >
        update your buyer details, preferences and budget. this helps brokers and the
        platform match you with the right businesses.
      </p>

      <div
        style={{
          maxWidth: "650px",
          margin: "0 auto",
          background: "#111",
          padding: "30px",
          borderRadius: "8px",
          border: "1px solid #333",
        }}
      >
        {/* name */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          your name
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            background: "#000",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            textTransform: "lowercase",
          }}
        />

        {/* email */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          email address
        </label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            background: "#000",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            textTransform: "lowercase",
          }}
        />

        {/* phone */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          phone number
        </label>
        <input
          type="text"
          value={form.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            background: "#000",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            textTransform: "lowercase",
          }}
        />

        {/* location */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          location
        </label>
        <input
          type="text"
          value={form.location}
          onChange={(e) => updateField("location", e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            background: "#000",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            textTransform: "lowercase",
          }}
        />

        {/* sectors */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          preferred sectors
        </label>
        <input
          type="text"
          value={form.sectors}
          onChange={(e) => updateField("sectors", e.target.value)}
          placeholder="technology, retail, food..."
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            background: "#000",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            textTransform: "lowercase",
          }}
        />

        {/* budget */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          budget (£)
        </label>
        <input
          type="text"
          value={form.budget}
          onChange={(e) => updateField("budget", e.target.value)}
          placeholder="e.g. £300,000"
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "30px",
            background: "#000",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            textTransform: "lowercase",
          }}
        />

        {/* save */}
        <button
          onClick={saveProfile}
          style={{
            width: "100%",
            padding: "14px",
            background: "#222",
            border: "1px solid #444",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
            textTransform: "lowercase",
            fontSize: "16px",
            marginBottom: "12px",
          }}
        >
          save profile
        </button>

        {/* back */}
        <a
          href="/business-market/buyer"
          style={{
            display: "block",
            width: "100%",
            padding: "12px",
            background: "#111",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            textAlign: "center",
            textDecoration: "none",
            cursor: "pointer",
            textTransform: "lowercase",
            fontSize: "14px",
          }}
        >
          go back
        </a>
      </div>

      <p
        style={{
          marginTop: "50px",
          textAlign: "center",
          fontSize: "14px",
          opacity: 0.8,
          textTransform: "lowercase",
        }}
      >
        if you need help, message or call us anytime.
      </p>
    </div>
  );
}
