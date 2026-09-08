"use client";

import React from "react";

type WatchWheelProps = {
  freeze: boolean;
};

export default function WatchWheel({ freeze }: WatchWheelProps) {
  return (
    <div className="relative w-[360px] h-[360px] overflow-hidden rounded-full">
      <img
        src="/watch-face.png"
        alt="Watch Face"
        className="w-full h-full object-contain"
      />
      {!freeze && (
        <img
          src="/watch-hands.png"
          alt="Watch Hands"
          className="absolute inset-0 w-full h-full object-contain animate-spin"
        />
      )}
    </div>
  );
}
