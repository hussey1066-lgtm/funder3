"use client";
"use client";



import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BusinessOfferNegotiationPage() {
  const router = useRouter();

  const [counter, setCounter] = useState("");

  const offer = {
    id: 1,
    listing: "ai tech startup",
    currentOffer: "£240,000",
    askingPrice: "£250,000",
    status: "pending",
    history: [
      { id: 1, type: "buyer", amount: "£230,000", time: "3 days ago" },
      { id: 2, type: "seller", amount: "£250,000", time: "2 days ago" },
      { id: 3, type: "buyer", amount: "£240,000", time: "2 hours ago" },
    ],
  };

  const submitCounterOffer = () => {
    router.push("/business-market/offers");
  };

  const acceptOffer = () => {
    router.push("/business-market/offers");
  };

  const declineOffer = () => {
    router.push("/business-market/offers");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "white",
        padding: "50px 20px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          marginBottom: "20px",
          textAlign: "center",
          textTransform: "lowercase",
        }}
      >
        offer negotiation
      </h1>

      <p
        style={{
          fontSize: "16px",
          marginBottom: "40px",
          textAlign: "center",
          maxWidth: "650px",
          marginLeft: "auto",
          marginRight: "auto",
          textTransform: "lowercase",
        }}
      >
        negotiate the offer, send counter‑offers, review history and manage the deal.
      </p>

      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: "#111",
          padding: "30px",
          borderRadius: "8px",
          border: "1px solid #333",
        }}
      >
        {/* listing info */}
        <h2
          style={{
            fontSize: "22px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          {offer.listing}
        </h2>

        <p
          style={{
            fontSize: "14px",
            opacity: 0.9,
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          current offer: {offer.currentOffer}
        </p>

        <p
          style={{
            fontSize: "14px",
            opacity: 0.7,
            marginBottom: "20px",
            textTransform: "lowercase",
          }}
        >
          asking price: {offer.askingPrice}
        </p>

        {/* offer history */}
        <h3
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          offer history
        </h3>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            marginBottom: "30px",
          }}
        >
          {offer.history.map((h) => (
            <div
              key={h.id}
              style={{
                background: "#000",
                padding: "15px",
                borderRadius: "6px",
                border: "1px solid #333",
              }}
            >
              <p
                style={{
                  fontSize: "14px",
                  opacity: 0.9,
                  marginBottom: "5px",
                  textTransform: "lowercase",
                }}
              >
                {h.type} offered {h.amount}
              </p>
              <p
                style={{
                  fontSize: "12px",
                  opacity: 0.6,
                  textTransform: "lowercase",
                }}
              >
                {h.time}
              </p>
            </div>
          ))}
        </div>

        {/* counter offer */}
        <h3
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          send counter‑offer
        </h3>

        <input
          type="text"
          placeholder="enter counter‑offer amount"
          value={counter}
          onChange={(e) => setCounter(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            background: "#000",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            textTransform: "lowercase",
          }}
        />

        <button
          onClick={submitCounterOffer}
          style={{
            width: "100%",
            padding: "14px",
            background: "#222",
            border: "1px solid #444",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
            textTransform: "lowercase",
            fontSize: "16px",
            marginBottom: "20px",
          }}
        >
          submit counter‑offer
        </button>

        {/* accept / decline */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <button
            onClick={acceptOffer}
            style={{
              flex: 1,
              padding: "14px",
              background: "#222",
              border: "1px solid #444",
              borderRadius: "6px",
              color: "white",
              cursor: "pointer",
              textTransform: "lowercase",
              fontSize: "14px",
            }}
          >
            accept offer
          </button>

          <button
            onClick={declineOffer}
            style={{
              flex: 1,
              padding: "14px",
              background: "#111",
              border: "1px solid #333",
              borderRadius: "6px",
              color: "white",
              cursor: "pointer",
              textTransform: "lowercase",
              fontSize: "14px",
            }}
          >
            decline offer
          </button>
        </div>

        {/* back */}
        <a
          href="/business-market/offers"
          style={{
            display: "block",
            width: "100%",
            padding: "12px",
            background: "#111",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            textAlign: "center",
            textDecoration: "none",
            cursor: "pointer",
            textTransform: "lowercase",
            fontSize: "14px",
          }}
        >
          go back
        </a>
      </div>

      <p
        style={{
          marginTop: "50px",
          textAlign: "center",
          fontSize: "14px",
          opacity: 0.8,
          textTransform: "lowercase",
        }}
      >
        if you need help, message or call us anytime.
      </p>
    </div>
  );
}
