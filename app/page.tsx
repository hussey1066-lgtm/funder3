"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import "../styles/components.css";

const bubbles = [
  { id: 1, label: "Need a loan", route: "/loan" },
  { id: 2, label: "Investors wanting investments", route: "/investors" },
  { id: 3, label: "Businesses wanting investment", route: "/business" },
  { id: 4, label: "Rent or List a Property", route: "/property" },
  { id: 5, label: "Buy or Sell a Business", route: "/business-sale" },
  { id: 6, label: "Sell a Property", route: "/property-sale" },
  { id: 7, label: "Financial Services", route: "/services" },
];

export default function HomePage() {
  const [loaded, setLoaded] = useState<number>(0);
  const [rotation, setRotation] = useState<number>(0);
  const [finalSpinDone, setFinalSpinDone] = useState<boolean>(false);

  useEffect(() => {
    if (loaded < bubbles.length) {
      const timer = setTimeout(() => {
        setLoaded((prev) => prev + 1);
        setRotation((prev) => prev + 360 / bubbles.length); // step rotation
      }, 1500);
      return () => clearTimeout(timer);
    } else if (loaded === bubbles.length && !finalSpinDone) {
      // trigger one full revolution after last bubble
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
        <h1>Hi, I'm Andy — your AI assistant.</h1>
        <p>Welcome to Funder.com.</p>
        <p>We connect people with opportunities.</p>
        <p>Choose a bubble to begin.</p>
      </section>

      <section className="bubble-wheel">
        <div
          className="ferris-wheel-container"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: "transform 1s ease-out",
          }}
        >
          {bubbles.slice(0, loaded).map((b, i) => (
            <div
              key={b.id}
              className="bubble"
              style={{
                transform: `rotate(${i * (360 / bubbles.length)}deg) translate(150px) rotate(-${i * (360 / bubbles.length)}deg)`,
              }}
            >
              <a href={b.route}>{b.label}</a>
            </div>
          ))}
        </div>
        <div className="watch-image">
          <Image src="/images/watch-mechanics.jpg" alt="Watch" width={400} height={400} />
        </div>
      </section>
    </main>
  );
}
