"use client";

interface JourneyOptionProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

export default function JourneyOption({
  label,
  selected,
  onClick,
}: JourneyOptionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        w-full
        rounded-2xl
        border
        p-4
        text-left
        transition-all
        duration-300
        ${
          selected
            ? "border-[#D4AF37] bg-[#D4AF37]/10"
            : "border-white/10 bg-white/5 hover:border-[#D4AF37]/50"
        }
      `}
    >
      <div className="flex items-center gap-4">
        <div
          className={`
            h-5
            w-5
            rounded-full
            border
            ${
              selected
                ? "border-[#D4AF37] bg-[#D4AF37]"
                : "border-white/20"
            }
          `}
        />
        <span className="text-white">
          {label}
        </span>
      </div>
    </button>
  );
}
