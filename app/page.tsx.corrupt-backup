"use client";

import image from "next/image";

import RotatingBubbles from "./components/RotatingBubbles";
import FunderWatch from "./components/FunderWatch";

export default function HomePage() {
  return (
    <div className="homepage">
      <div className="marketplace-layout">

        <aside className="andy-panel">
          <h2>Andy AI</h2>

          <p>Every journey starts somewhere.</p>

          <p>Explore one of the six marketplaces.</p>

          <div className="question-card">
            <strong>Ask Andy</strong>
            <p>
              I'll guide you through the journey and help
              connect you with the right opportunities.
            </p>
          </div>
        </aside>

        <section className="watch-stage">
          <div className="watch-shell">

            <div
              style={{
                position: "absolute",
                left:"410px",
                top: "470px",
                width: "320px",
                height: "320px",
                transform: "translate(-50%, -50%)",
                borderRadius: "50%",
                overflow: "hidden",
                border: "8px solid #d4af37",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fbbf24",
                fontSize: "32px",
                fontWeight: 800,
                zIndex: 1,
              }}
            >
            <FunderWatch />
            </div>

            <RotatingBubbles />

          </div>
        </section>

        <aside className="marketplace-panel">
          <h2>Marketplace</h2>

          <p>Select a marketplace bubble to begin.</p>

          <div className="question-card">
            <h3>Loans</h3>

            <div className="question-options">
              <button>Looking For Funding</button>
              <button>Offering Funding</button>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}
