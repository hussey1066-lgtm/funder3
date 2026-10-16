"use client";

import React from "react";

type BubbleCardProps = {
  title: string;
  link: string;
  onSelect: (bubble: {
    title: string;
    link: string;
  }) => void;
};

export default function BubbleCard({
  title,
  link,
  onSelect,
}: BubbleCardProps) {
  const colours: Record<
    string,
    {
      start: string;
      end: string;
      subtitle: string;
    }
  > = {
    Loans: {
      start: "#2563eb",
      end: "#1e40af",
      subtitle: "Borrow • Lend • Finance",
    },

    Investors: {
      start: "#9333ea",
      end: "#6d28d9",
      subtitle: "Capital • Opportunities",
    },

    Businesses: {
      start: "#f59e0b",
      end: "#d97706",
      subtitle: "Buy • Sell • Grow",
    },

    Property: {
      start: "#22c55e",
      end: "#15803d",
      subtitle: "Buy • Sell • Rent",
    },

    Agents: {
      start: "#06b6d4",
      end: "#0891b2",
      subtitle: "Professional Services",
    },

    Aftercare: {
      start: "#f97316",
      end: "#ea580c",
      subtitle: "Support • Maintenance",
    },
  };

  const config =
    colours[title] ||
    {
      start: "#2563eb",
      end: "#1e40af",
      subtitle: "",
    };

  return (
    <button
      onClick={() =>
        onSelect({
          title,
          link,
        })
      }
      style={{
        width: "140px",
        height: "140px",
        borderRadius: "50%",
        border: "3px solid rgba(255,255,255,0.15)",
        background: `linear-gradient(135deg, ${config.start}, ${config.end})`,
        color: "#ffffff",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "12px",
        boxShadow: `0 0 30px ${config.start}`,
        transition: "all .3s ease",
      }}
    >
      <div
        style={{
          fontSize: "22px",
          fontWeight: 800,
          marginBottom: "8px",
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontSize: "10px",
          lineHeight: "1.3",
          maxWidth: "95px",
          opacity: 0.95,
        }}
      >
        {config.subtitle}
      </div>
    </button>
  );
}
