"use client";
"use client";



import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import investors from "@/data/investors.json";
import businessMessages from "@/data/businessMessages.json";

export default function BusinessMessagingThreadPage() {
  const { id } = useParams();
  const [reply, setReply] = useState("");

  const thread = businessMessages.find((t) => String(t.id) === String(id));
  const investor = investors.find((i) => i.id === thread?.investorId);

  const messages = thread?.messages || [];

  const sendReply = () => {
    alert("message sent");
    setReply("");
  };

  if (!thread) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#000",
          color: "white",
          padding: "50px 20px",
          textAlign: "center",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <h1 style={{ textTransform: "lowercase" }}>conversation not found</h1>
      </div>
    );
  }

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
      {/* header */}
      <h1
        style={{
          fontSize: "32px",
          marginBottom: "10px",
          textAlign: "center",
          textTransform: "lowercase",
        }}
      >
        conversation
      </h1>

      <p
        style={{
          fontSize: "16px",
          marginBottom: "40px",
          textAlign: "center",
          opacity: 0.8,
          textTransform: "lowercase",
        }}
      >
        chatting with {investor?.name || "investor"}
      </p>

      {/* messages */}
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              background: msg.sender === "business" ? "#111" : "#1a1a1a",
              padding: "20px",
              borderRadius: "8px",
              border: "1px solid #333",
            }}
          >
            <p
              style={{
                fontSize: "14px",
                marginBottom: "10px",
                textTransform: "lowercase",
                opacity: 0.9,
              }}
            >
              {msg.content}
            </p>

            <p
              style={{
                fontSize: "12px",
                opacity: 0.6,
                textTransform: "lowercase",
              }}
            >
              {msg.time}
            </p>
          </div>
        ))}
      </div>

      {/* reply box */}
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: "#111",
          padding: "25px",
          borderRadius: "8px",
          border: "1px solid #333",
        }}
      >
        <textarea
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="type your message..."
          rows={4}
          style={{
            width: "100%",
            padding: "12px",
            background: "#000",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            resize: "none",
            marginBottom: "20px",
            textTransform: "lowercase",
          }}
        />

        <button
          onClick={sendReply}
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
          }}
        >
          send message
        </button>
      </div>

      {/* back */}
      <a
        href="/business-market/messages"
        style={{
          display: "block",
          width: "100%",
          maxWidth: "700px",
          margin: "40px auto 0",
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
