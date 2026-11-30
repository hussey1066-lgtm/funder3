"use client";

type EcosystemWheelProps = {
  selected: string;
  onSelect: (marketplace: string) => void;
};

const markets = [
  "Property",
  "Businesses",
  "Investors",
  "Funding",
  "Services",
  "Aftercare",
];

export default function EcosystemWheel({
  selected,
  onSelect,
}: EcosystemWheelProps) {
  const radius = 240;
  const center = 350;

  return (
    <div
      style={{
        position: "relative",
        width: 700,
        height: 700,
      }}
    >
      {/* GOLD OUTER RING */}

      <div
        style={{
          position: "absolute",
          width: 625,
          height: 625,
          borderRadius: "50%",
          border: "8px solid #d4af37",
          left: 10,
          top: 10,
          boxShadow:
            "0 0 40px rgba(212,175,55,0.5)",
        }}
      />

      {/* WATCH */}

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 240,
          height: 240,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          overflow: "hidden",
          border: "6px solid #d4af37",
          boxShadow:
            "0 0 30px rgba(212,175,55,0.45)",
          backgroundImage:
            "url('/images/watch-mechanics.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "rgba(0,0,0,0.35)",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            zIndex: 2,
          }}
        >
          <div
            style={{
              color: "#d4af37",
              fontSize: 14,
              letterSpacing: 3,
              fontWeight: 700,
            }}
          >
            FUNDER
          </div>

          <div
            style={{
              fontSize: 34,
              fontWeight: 800,
              marginTop: 6,
            }}
          >
            MONEY
          </div>

          <div
            style={{
              fontSize: 13,
              opacity: 0.9,
              marginTop: 4,
            }}
          >
            IS ONLY THE
          </div>

          <div
            style={{
              fontSize: 13,
              opacity: 0.9,
            }}
          >
            BEGINNING
          </div>
        </div>
      </div>

      {/* MARKETPLACE BUBBLES */}

      {markets.map((market, index) => {
        const angle =
          ((Math.PI * 2) / markets.length) *
            index -
          Math.PI / 2;

        const x =
          center + radius * Math.cos(angle);

        const y =
          center + radius * Math.sin(angle);

        const active =
          selected === market;

        return (
          <button
            key={market}
            onClick={() => onSelect(market)}
            style={{
              position: "absolute",
              left: x - 70,
              top: y - 70,
              width: 140,
              height: 140,
              borderRadius: "50%",
              border: active
                ? "4px solid #d4af37"
                : "2px solid rgba(255,255,255,0.15)",
              background: active
                ? "linear-gradient(135deg,#2563eb,#1e3a8a)"
                : "linear-gradient(135deg,#1e40af,#1e3a8a)",
              color: "white",
              fontWeight: 700,
              fontSize: 16,
              cursor: "pointer",
              boxShadow: active
                ? "0 0 25px rgba(212,175,55,0.6)"
                : "0 0 15px rgba(0,0,0,0.35)",
              transition: "all .25s ease",
            }}
          >
            {market}
          </button>
        );
      })}
    </div>
  );
}
