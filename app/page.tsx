"use client";

import { useState } from "react";
import RotatingBubbles from "./components/RotatingBubbles";

export default function Home() {
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#001F3F",
        color: "white",
        display: "flex",
        flexDirection: "column"
      }}
    >

      {/* NAVIGATION BAR */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: 60,
          backgroundColor: "#003366",
          color: "white",
          fontSize: 24,
          fontWeight: "bold",
          display: "flex",
          alignItems: "center",
          paddingLeft: 20,
          zIndex: 999999,
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
        }}
      >
        Funder
      </div>

      {/* MAIN CONTENT */}
      <div
        style={{
          marginTop: 120,
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          paddingLeft: 40,
          paddingRight: 40
        }}
      >

        {/* LEFT SIDE — ONLY SHOW IF NO CARD SELECTED */}
        {!selectedCard && (
          <div
            style={{
              width: 460,
              color: "white",
              fontSize: 22,
              lineHeight: 1.35,
              fontWeight: "500",
              paddingRight: 10,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              minHeight: 600
            }}
          >
            <div style={{ marginBottom: 14 }}>Hi, I'm Andy — your AI assistant.</div>
            <div style={{ marginBottom: 14 }}>Welcome to Funder.com.</div>
            <div style={{ marginBottom: 14 }}>We connect people with opportunities.</div>
            <div style={{ marginBottom: 14 }}>Choose a bubble to begin.</div>
            <div style={{ marginBottom: 14 }}>If you are an existing user, you can login above.</div>
            <div style={{ marginBottom: 24 }}>
              We also offer chat and video calls if you need to contact us.
            </div>

            {/* BUTTONS */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <button
                onClick={() => (window.location.href = "/chat")}
                style={{
                  width: 240,
                  height: 50,
                  backgroundColor: "#6EC1FF",
                  border: "none",
                  borderRadius: 8,
                  color: "white",
                  fontSize: 20,
                  fontWeight: "600",
                  cursor: "pointer",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.25)"
                }}
              >
                Start Chat
              </button>

              <button
                onClick={() => (window.location.href = "/videocall")}
                style={{
                  width: 240,
                  height: 50,
                  backgroundColor: "#003366",
                  border: "none",
                  borderRadius: 8,
                  color: "white",
                  fontSize: 20,
                  fontWeight: "600",
                  cursor: "pointer",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.25)"
                }}
              >
                Book Video Call
              </button>
            </div>
          </div>
        )}

        {/* RIGHT SIDE — SHOW WHEEL IF NO CARD SELECTED */}
        {!selectedCard && (
          <div
            style={{
              position: "relative",
              width: 600,
              height: 600,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1
            }}
          >
            {/* WATCH EXACT CENTRE — 25% LARGER */}
            <img
              src="/images/watch-mechanics.jpg"
              alt="watch"
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: 198,
                height: 198,
                borderRadius: "50%",
                objectFit: "cover",
                zIndex: 10
              }}
            />

            <RotatingBubbles onSelect={setSelectedCard} />
          </div>
        )}

        {/* RIGHT SIDE — SHOW CARD OPTIONS WHEN SELECTED */}
        {selectedCard && (
          <div
            style={{
              width: 600,
              minHeight: 600,
              backgroundColor: "#00264d",
              padding: 30,
              borderRadius: 12,
              boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
            }}
          >
            <h2 style={{ marginBottom: 20 }}>{selectedCard.title}</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <button
                onClick={() => (window.location.href = selectedCard.link)}
                style={{
                  width: 300,
                  height: 55,
                  backgroundColor: "#4A90E2",
                  border: "none",
                  borderRadius: 8,
                  color: "white",
                  fontSize: 20,
                  fontWeight: "600",
                  cursor: "pointer",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.25)"
                }}
              >
                Continue
              </button>

              <button
                onClick={() => setSelectedCard(null)}
                style={{
                  width: 300,
                  height: 55,
                  backgroundColor: "#6EC1FF",
                  border: "none",
                  borderRadius: 8,
                  color: "white",
                  fontSize: 20,
                  fontWeight: "600",
                  cursor: "pointer",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.25)"
                }}
              >
                Back
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
