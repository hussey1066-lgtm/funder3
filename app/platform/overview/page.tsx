"use client";
import { useState } from "react";

export default function PlatformOverview() {
  const [freeze, setFreeze] = useState(false);
  const [showVisuals, setShowVisuals] = useState(false);

  const bubbles = [
    { title: "Need a Loan?", link: "/loan" },
    { title: "Buy or Sell a Business", link: "/business" },
    { title: "Buy or Sell a Property", link: "/property" },
    { title: "Rent a Property / List a Property", link: "/rent" },
    { title: "Investors Needing Businesses", link: "/investors" },
    { title: "Businesses Needing Investment", link: "/investment" },
  ];

  const radius = 210;

  return (
    <main className="flex flex-row w-full h-screen overflow-hidden">

      {/* LEFT SIDE — 35% */}
      <div className="w-[35%] h-full pt-20 pl-6 text-blue-200">
        <div className="text-3xl font-bold mb-6">
          Welcome to Funder
        </div>

        <div className="text-lg leading-relaxed">
          I am your AI assistant.
          I can freeze the visuals or unfreeze them.
          Click below to begin.
        </div>

        <div className="mt-8 flex gap-4">
          <button
            onClick={() => setFreeze(true)}
            className="px-4 py-2 bg-blue-700 rounded-lg"
          >
            Freeze
          </button>

          <button
            onClick={() => {
              setFreeze(false);
              setShowVisuals(true);
            }}
            className="px-4 py-2 bg-blue-500 rounded-lg"
          >
            Unfreeze
          </button>
        </div>

        {showVisuals && (
          <div className="mt-12 text-blue-300 animate-fade-in">
            Left-side visuals begin…
          </div>
        )}
      </div>

      {/* RIGHT SIDE — 65% */}
      <div className="w-[65%] h-full flex items-center justify-center">
        <div className="relative w-[600px] h-[600px]">

          {/* WATCH WHEEL */}
          <div
            className="absolute inset-0 flex items-center justify-center z-10"
            style={{ transform: "translate(60px, 60px)" }}
          >
            <div className="relative w-[420px] h-[420px] overflow-hidden rounded-full">
              <img
                src="/images/watch-mechanics.jpg"
                alt="Wheel"
                className="absolute inset-0 w-full h-full object-cover rounded-full"
              />

              <div className="absolute inset-0 flex items-center justify-center translate-y-[35px]">
                <img
                  src="/images/watch-hands.png"
                  alt="Watch Hands"
                  className="w-[120px] h-[120px] object-contain"
                />
              </div>
            </div>
          </div>

          {/* ROTATING BUBBLES */}
          <div
            className="absolute inset-0 flex items-center justify-center z-20"
            style={{ transform: "translate(60px, 60px)" }}
          >
            <div className={`absolute w-full h-full ${freeze ? "" : "animate-spin-slow"}`}>
              <div className="absolute inset-0">
                {bubbles.map((b, i) => {
                  const angle = (i / bubbles.length) * 360;
                  const rad = angle * (Math.PI / 180);
                  const x = radius * Math.cos(rad);
                  const y = radius * Math.sin(rad) + 35;

                  return (
                    <a
                      key={i}
                      href={b.link}
                      className="absolute z-20"
                      style={{
                        left: `calc(50% + ${x}px - 70px)`,
                        top: `calc(50% + ${y}px - 70px)`,
                      }}
                    >
                      <div className="flex items-center justify-center w-40 h-40 rounded-full bg-[#0f1a2b] border border-[#1e3a5f] text-[#6bb6ff] shadow-[0_0_25px_rgba(0,0,0,0.45)] hover:scale-110 transition-transform duration-200 cursor-pointer p-4 text-center">
                        <div className="font-semibold text-sm">
                          {b.title}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
