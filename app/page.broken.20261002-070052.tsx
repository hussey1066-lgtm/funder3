"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { homepageWheel } from "@/src/config/marketplaceRegistry";
import "../styles/components.css";

const bubbles = homepageWheel.map((item, index) => ({
  id: index + 1,
  label: item.label,
  route: item.route,
  color: item.color,
}));

export default function HomePage() {
  const [loaded, setLoaded] = useState<number>(0);
  const [rotation, setRotation] = useState<number>(0);
  const [finalSpinDone, setFinalSpinDone] = useState<boolean>(false);

  useEffect(() => {
    if (loaded < bubbles.length) {
      const timer = setTimeout(() => {
        setLoaded((prev) => prev + 1);
        setRotation((prev) => prev + 360 / bubbles.length);
      }, 1500);

      return () => clearTimeout(timer);
    }

    if (loaded === bubbles.length && !finalSpinDone) {
      const timer = setTimeout(() => {
        setRotation((prev) => prev + 360);
        setFinalSpinDone(true);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [loaded, finalSpinDone]);

  return (
    <main className="homepage">
      <section className="intro-text">
        <h1>Hi, I'm Andy.</h1>

        <p>Welcome to Funder.</p>

        <p>
          I can help you navigate opportunities across property,
          businesses, investors, funding, services and aftercare.
        </p>

        <p>Select a marketplace to begin your journey.</p>
      </section>

      <section className="bubble-wheel">
        <div
          className="ferris-wheel-container"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: "transform 1s ease-out",
          }}
        >
          {bubbles.slice(0, loaded).map((bubble, index) => (
            <div
              key={bubble.id}
              className="bubble"
              style={{
                background: bubble.color,
                transform: `
                  rotate(${index * (360 / bubbles.length)}deg)
                  translate(150px)
                  rotate(-${index * (360 / bubbles.length)}deg)
                `,
              }}
            >
              {bubble.route}
                {bubble.label}
              </a>
            </div>
          ))}
        </div>

        <div className="watch-image">
          /images/watch-mechanics.jpg
        </div>
      </section>
    </main>
  );
}
