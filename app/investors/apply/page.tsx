"use client";
"use client";



import { useRouter } from "next/navigation";
import { useState } from "react";

export default function InvestorApply() {
  const router = useRouter();

  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    router.push("/investors/applications");
  };

  const goBack = () => {
    router.push("/investors/opportunities");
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
          fontSize: "30px",
          marginBottom: "20px",
          textAlign: "center",
          textTransform: "lowercase",
        }}
      >
        apply for investment
      </h1>

      <p
        style={{
          fontSize: "16px",
          marginBottom: "40px",
          textAlign: "center",
          maxWidth: "600px",
          marginLeft: "auto",
          marginRight: "auto",
          textTransform: "lowercase",
        }}
      >
        submit your investment offer and message to the business. they will review
        your application and respond inside your investor dashboard.
      </p>

      <div
        style={{
          maxWidth: "550px",
          margin: "0 auto",
          background: "#111",
          padding: "30px",
          borderRadius: "8px",
          border: "1px solid #333",
        }}
      >
        {/* investment amount */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          investment amount (£)
        </label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="enter amount"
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

        {/* message */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "8px",
            textTransform: "lowercase",
          }}
        >
          message to business
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="write a short message"
          style={{
            width: "100%",
            padding: "12px",
            height: "120px",
            marginBottom: "20px",
            background: "#000",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            textTransform: "lowercase",
            resize: "none",
          }}
        />

        {/* submit */}
        <button
          onClick={handleSubmit}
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
          submit application
        </button>

        {/* back */}
        <button
          onClick={goBack}
          style={{
            width: "100%",
            padding: "12px",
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
