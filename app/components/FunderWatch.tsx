"use client";

export default function FunderWatch() {
  return (
    <div
      style={{
        position: "relative",
        width: "320px",
        height: "320px",
        borderRadius: "50%",
        overflow: "hidden",
        border: "8px solid #d4af37",
        boxShadow: "0 0 30px rgba(212,175,55,0.4)",
        backgroundImage: "url('/images/watch-mechanics.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.25), transparent 45%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "4px",
          height: "90px",
          background: "#d4af37",
          transform: "translateX(-50%) rotate(45deg)",
          transformOrigin: "bottom center",
          borderRadius: "4px",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "12px",
          height: "12px",
          background: "#d4af37",
          borderRadius: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "16px",
          width: "100%",
          textAlign: "center",
          color: "#d4af37",
          fontWeight: 700,
          letterSpacing: "2px",
          fontSize: "12px",
        }}
      >
        PROPERTY
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "20px",
          width: "100%",
          textAlign: "center",
          color: "#ffffff",
          fontWeight: 700,
          fontSize: "14px",
        }}
      >
        ANDY
      </div>
    </div>
  );
}
