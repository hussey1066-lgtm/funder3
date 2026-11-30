"use client";

import { useState } from "react";

import Navbar from "./components/navbar";
import AndyPanel from "./components/home/AndyPanel";
import MarketplacePanel from "./components/home/MarketplacePanel";
import EcosystemWheel from "./components/home/EcosystemWheel";

export default function HomePage() {
  const [selectedMarketplace, setSelectedMarketplace] =
    useState("Funding");

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#020617,#07153d,#020617)",
        color: "white",
      }}
    >
      <Navbar />

<div
  style={{
    maxWidth: "1700px",
    margin: "0 auto",
    padding: "0px 40px 5px 40px",
    textAlign: "center",
  }}
>
  <div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 700,
              lineHeight: 1,
              color: "#ffffff",
              textAlign: "center",
            }}
          >
            Many Dreams.
          </div>

          <div
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "#d4af37",
              textAlign: "center",
            }}
          >
            Only One Funder.
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "280px 1fr 360px",
          alignItems: "start",
          maxWidth: "1700px",
          margin: "0 auto",
          gap: "40px",
          padding: "20px 40px",
        }}
      >
        <AndyPanel />

        <EcosystemWheel
          selected={selectedMarketplace}
          onSelect={setSelectedMarketplace}
        />

        <MarketplacePanel
          selectedMarketplace={selectedMarketplace}
        />
      </div>
    </div>
  );
}
