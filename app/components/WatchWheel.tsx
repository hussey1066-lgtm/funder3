"use client";

export default function WatchWheel({ freeze }) {
  return (
    <div className="relative w-[360px] h-[360px] overflow-hidden rounded-full">
      <img
        src="/images/watch-mechanics.jpg"
        alt="Wheel"
        className="absolute inset-0 w-full h-full object-cover rounded-full"
      />

      {/* Hands lowered to match true visual center */}
      <div className="absolute inset-0 flex items-center justify-center translate-y-[30px]">
        <img
          src="/images/watch-hands.png"
          alt="Watch Hands"
          className="w-[110px] h-[110px] object-contain"
        />
      </div>
    </div>
  );
}
