"use client";

export default function BubbleCard({ title, link, onSelect }) {
  return (
    <div
      onClick={() => onSelect({ title, link })}
      style={{
        width: 112,
        height: 112,
        backgroundColor: "#ffffff",
        borderRadius: "50%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: 10,
        cursor: "pointer",
        boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
        fontSize: 14,
        fontWeight: "600",
        color: "#003366"
      }}
    >
      {title}
    </div>
  );
}
