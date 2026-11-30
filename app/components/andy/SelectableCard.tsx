"use client";

interface SelectableCardProps {
  label: string;
  value: string;
  selected: string;
  onSelect: (value: string) => void;
}

export default function SelectableCard({
  label,
  value,
  selected,
  onSelect,
}: SelectableCardProps) {
  const isSelected = selected === value;

  return (
    <div
      onClick={() => onSelect(value)}
      style={{
        padding: "20px",
        borderRadius: "14px",
        cursor: "pointer",
        background: isSelected
          ? "rgba(37,99,235,0.30)"
          : "#0f172a",
        border: isSelected
          ? "2px solid #38bdf8"
          : "1px solid rgba(255,255,255,0.1)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        transition: "all 0.2s ease",
      }}
    >
      <span
        style={{
          color: "white",
          fontSize: "18px",
          fontWeight: 500,
        }}
      >
        {label}
      </span>

      <span
        style={{
          fontSize: "26px",
          color: isSelected
            ? "#22c55e"
            : "#64748b",
          fontWeight: 700,
        }}
      >
        {isSelected ? "✓" : "○"}
      </span>
    </div>
  );
}
