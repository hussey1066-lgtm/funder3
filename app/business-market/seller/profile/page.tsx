"use client";
"use client";



import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BusinessSellerProfilePage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "jane smith",
    email: "jane@example.com",
    phone: "+44 7123 987654",
    location: "manchester",
    businessType: "technology, ecommerce",
    sellingReason: "retirement / new venture",
  });

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const saveProfile = () => {
    router.push("/business-market/seller");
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
        seller profile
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
        update your seller details, business preferences and selling motivations.
        this helps brokers and buyers understand your goals.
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

        {/* business type */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          business type(s)
        </label>
        <input
          type="text"
          value={form.businessType}
          onChange={(e) => updateField("businessType", e.target.value)}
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

        {/* selling reason */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          reason for selling
        </label>
        <textarea
          value={form.sellingReason}
          onChange={(e) => updateField("sellingReason", e.target.value)}
          rows={4}
          placeholder="retirement, relocation, new venture..."
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "30px",
            background: "#000",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            resize: "none",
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
          href="/business-market/seller"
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
