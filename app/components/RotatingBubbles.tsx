"use client";

import React, { useEffect, useState } from "react";
import BubbleCard from "./BubbleCard";

type Bubble = {
  title: string;
  description: string;
  link: string;
};

type RotatingBubblesProps = {
  onSelect?: (bubble: Bubble) => void;
};

export default function RotatingBubbles({
  onSelect,
}: RotatingBubblesProps) {

const bubbles: Bubble[] = [
  {
    title: "Funding",
    description: "Borrow • Lend • Finance",
    link: "/andy-funding-v2",
  },
  {
    title: "Investors",
    description: "Capital • Opportunities",
    link: "/andy-investors-v2",
  },
  {
    title: "Businesses",
    description: "Buy • Sell • Grow",
    link: "/andy-business-v2",
  },
  {
    title: "Property",
    description: "Buy • Sell • Rent",
    link: "/andy-property-v2",
  },
  {
    title: "Services",
    description: "Professional Services",
    link: "/andy-services-v2",
  },
  {
    title: "Aftercare",
    description: "Support • Maintenance",
    link: "/andy-aftercare-v2",
  },
];
  const [activeBubble, setActiveBubble] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBubble((prev) => (prev + 1) % bubbles.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [bubbles.length]);

  const radius = 240;
  const centerX = 400;
  const centerY = 200
;

  return (
    <div
      style={{
        position: "relative",
        width: 600,
        height: 600,
      }}
    >
      {bubbles.map((bubble, index) => {
        const angle =
          ((2 * Math.PI) / bubbles.length) * index -
          Math.PI / 2;

        const x =
          centerX + radius * Math.cos(angle);

        const y =
          centerY + radius * Math.sin(angle);

        const isActive =
          activeBubble === index;

        return (
          <div
            key={bubble.title}
            style={{
              position: "absolute",
              left: x - 70,
              top: y - 70,
              transform: isActive
                ? "scale(1.15)"
                : "scale(1)",
              transition:
                "all .4s ease-in-out",
              zIndex: isActive ? 50 : 10,
            }}
          >
            <BubbleCard
              title={bubble.title}
              link={bubble.link}
              onSelect={
                onSelect ?? (() => {})
              }
            />
          </div>
        );
      })}
    </div>
  );
}
