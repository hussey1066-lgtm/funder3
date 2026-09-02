"use client";
"use client";



import { useRouter } from "next/navigation";
import { useState } from "react";

export default function BusinessSellListingCreate() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    sector: "",
    location: "",
    revenue: "",
    ebitda: "",
    askingPrice: "",
    description: "",
  });

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const submitListing = () => {
    router.push("/business-market/services/sell");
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
        create business listing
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
        list your business for sale. verified buyers and brokers will be able to view
        your listing once approved.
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
        {/* business name */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          business name
        </label>
        <input
          type="text"
          placeholder="enter business name"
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

        {/* sector */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          sector
        </label>
        <input
          type="text"
          placeholder="technology, retail, food, manufacturing..."
          value={form.sector}
          onChange={(e) => updateField("sector", e.target.value)}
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
          placeholder="city or region"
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

        {/* revenue */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          annual revenue (£)
        </label>
        <input
          type="text"
          placeholder="e.g. 150,000"
          value={form.revenue}
          onChange={(e) => updateField("revenue", e.target.value)}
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

        {/* ebitda */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          ebitda (£)
        </label>
        <input
          type="text"
          placeholder="e.g. 45,000"
          value={form.ebitda}
          onChange={(e) => updateField("ebitda", e.target.value)}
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

        {/* asking price */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          asking price (£)
        </label>
        <input
          type="text"
          placeholder="e.g. 250,000"
          value={form.askingPrice}
          onChange={(e) => updateField("askingPrice", e.target.value)}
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

        {/* description */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          business description
        </label>
        <textarea
          placeholder="describe your business"
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          rows={5}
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

        {/* submit */}
        <button
          onClick={submitListing}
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
          submit listing
        </button>

        {/* back */}
        <a
          href="/business-market/services/sell"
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
