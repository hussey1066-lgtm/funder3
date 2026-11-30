"use client";

import { useRouter } from "next/navigation";

type MarketplacePanelProps = {
  selectedMarketplace?: string;
};

export default function MarketplacePanel({
  selectedMarketplace = "Funding",
}: MarketplacePanelProps) {
  const router = useRouter();

  return (
    <div
      style={{
        width: "340px",
        background: "rgba(7,21,61,0.25)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(255,255,255,0.05)",
        borderRadius: "24px",
        padding: "24px",
        color: "white",
        minHeight: "620px",
        marginTop: "60px",
      }}
    >
      <div
        style={{
          color: "#38bdf8",
          fontWeight: 700,
          marginBottom: "10px",
        }}
      >
        Marketplace
      </div>

      <h2
        style={{
          fontSize: "24px",
          marginTop: 0,
          marginBottom: "10px",
        }}
      >
        {selectedMarketplace} Marketplace
      </h2>

      <p
        style={{
          color: "#cbd5e1",
          lineHeight: "1.6",
          marginBottom: "24px",
        }}
      >
        Choose the button that best matches your goal.
      </p>

{selectedMarketplace === "Funding" && (
  <>
    <button
      style={buttonStyle}
      onClick={() =>
        router.push("/andy/funding")
      }
    >
      Looking For Funding
    </button>

    <button
      style={buttonStyle}
      onClick={() =>
        router.push("/andy/funding-partner")
      }
    >
      Become A Funding Partner
    </button>

    <div style={infoBoxStyle}>
     we offer

      ✅ Personal Loans
      <br />
      ✅ Business Loans
      <br />
      ✅ Property Finance
      <br />
      ✅ Investor Funding
    </div>
  </>
     )}

      {selectedMarketplace === "Property" && (
        <>
          <button
            style={buttonStyle}
            onClick={() =>
              router.push("/andy/property/buy")
            }
          >
            Buy Property
          </button>

          <button
            style={buttonStyle}
            onClick={() =>
              router.push("/andy/property/rent")
            }
          >
            Rent Property
          </button>

          <button
            style={buttonStyle}
            onClick={() =>
              router.push("/andy/property/sell")
            }
          >
            Sell Property
          </button>

          <button
            style={buttonStyle}
            onClick={() =>
              router.push(
                "/andy/property/list-rental"
              )
            }
          >
            List A Rental Property
          </button>
        </>
      )}

      {selectedMarketplace === "Businesses" && (
        <>
          <button style={buttonStyle}>
            Buy A Business
          </button>

          <button style={buttonStyle}>
            Sell A Business
          </button>

          <button style={buttonStyle}>
            Business Investment
          </button>

          <button style={buttonStyle}>
            Business Finance
          </button>
        </>
      )}

      {selectedMarketplace === "Investors" && (
        <>
          <button style={buttonStyle}>
            Looking To Invest
          </button>

          <button style={buttonStyle}>
            Seeking Investors
          </button>
        </>
      )}

      {selectedMarketplace === "Services" && (
        <>
          <button style={buttonStyle}>
            Find Services
          </button>

          <button style={buttonStyle}>
            Offer Services
          </button>
        </>
      )}

      {selectedMarketplace === "Aftercare" && (
        <>
          <button style={buttonStyle}>
            Removal Services
          </button>

          <button style={buttonStyle}>
            Utility Services
          </button>

          <button style={buttonStyle}>
            Trade Services
          </button>
        </>
      )}
    </div>
  );
}

const buttonStyle = {
  width: "100%",
  height: "56px",
  marginBottom: "12px",
  border: "none",
  borderRadius: "12px",
  cursor: "pointer",
  background:
    "linear-gradient(135deg,#2563eb,#1e40af)",
  color: "white",
  fontSize: "16px",
  fontWeight: 700,
} as const;

const infoBoxStyle = {
  marginTop: "20px",
  padding: "18px",
  borderRadius: "16px",
  background: "#1e293b",
  lineHeight: "1.8",
} as const;
