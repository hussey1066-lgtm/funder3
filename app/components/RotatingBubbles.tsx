"use client";

import React, { useEffect, useState } from "react";
import BubbleCard from "./BubbleCard";

type Bubble = {
  title: string;
  link: string;
};

type RotatingBubblesProps = {
  onSelect?: (bubble: Bubble) => void;
};

export default function RotatingBubbles({ onSelect }: RotatingBubblesProps) {
  const bubbles: Bubble[] = [
    { title: "Need a Loan?", link: "/need-a-loan" },
    { title: "Buy or Sell a Business", link: "/public/onboarding/business-step1" },
    { title: "Buy or Sell a Property", link: "/public/onboarding/property-step1" },
    { title: "Rent a Property / List a Property", link: "/public/onboarding/property-step1" },
    { title: "Investors Needing Businesses", link: "/public/onboarding/buyer-step1" },
    { title: "Businesses Needing Projects", link: "/public/onboarding/business-step1" },
    { title: "Need a Business Professional", link: "/public/onboarding/local-step1" }
  ];

  const radius = 230;
  const stepAngle = (2 * Math.PI) / bubbles.length;

  const [positions, setPositions] = useState<(Bubble | null)[]>(
    Array(bubbles.length).fill(null)
  );
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    if (loadedCount >= bubbles.length) return;

    const timer = setTimeout(() => {
      setPositions(prev => {
        const updated = [...prev];

        // load next bubble into slot 0
        updated[0] = bubbles[loadedCount];

        // rotate array one step (last to front)
        const rotated = [updated[updated.length - 1], ...updated.slice(0, updated.length - 1)];

        return rotated;
      });

      setLoadedCount(prev => prev + 1);
    }, 1450);

    return () => clearTimeout(timer);
  }, [loadedCount, bubbles.length]);

  const centerX = 300;
  const centerY = 300;

  return (
    <div
      style={{
        position: "relative",
        width: 600,
        height: 600,
        zIndex: 2
      }}
    >
      {positions.map((bubble, posIndex) => {
        if (!bubble) return null;

        const angle = posIndex * stepAngle;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);

        return (
<div
  key={`${bubble.title}-${posIndex}`}
  style={{
    position: "absolute",
    left: x,
    top: y
  }}
>
<BubbleCard
  title={bubble.title}
  link={bubble.link}
  onSelect={onSelect ?? (() => {})}
/>
</div>
        );
      })}
    </div>
  );
}
