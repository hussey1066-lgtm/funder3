"use client";

import { useState, useEffect } from "react";

type Card = {
  id: string;
  title: string;
};

interface Props {
  cards: Card[];
}

export default function FerrisWheel({ cards }: Props) {
  const [joinedCount, setJoinedCount] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (joinedCount < cards.length) {
        setJoinedCount((prev) => prev + 1);
        setRotation((prev) => prev + 360 / cards.length);
      } else if (!finished) {
        setRotation((prev) => prev + 360); // one final revolution
        setFinished(true);
      } else {
        clearInterval(interval);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [joinedCount, cards.length, finished]);

  return (
    <div className="relative w-[500px] h-[500px] mx-auto hidden md:block">
      {cards.slice(0, joinedCount).map((card, index) => {
        const angle = (360 / cards.length) * index + rotation;
        const radius = 200;
        const x = radius * Math.cos((angle * Math.PI) / 180);
        const y = radius * Math.sin((angle * Math.PI) / 180);

        return (
          <div
            key={card.id}
            className="absolute w-32 h-32 flex items-center justify-center bg-blue-600 text-white rounded-full shadow-lg transition-transform duration-1000"
            style={{
              transform: `translate(${x + 200}px, ${y + 200}px)`,
            }}
          >
            {card.title}
          </div>
        );
      })}
    </div>
  );
}
