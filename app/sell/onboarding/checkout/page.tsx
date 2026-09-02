"use client";
"use client";



import { useEffect, useState } from "react";

export default function SellerCheckout() {
  const [packageName, setPackageName] = useState<string | null>(null);
  const [price, setPrice] = useState<number>(0);

  useEffect(() => {
    const pkg = localStorage.getItem("listingPackage");
    setPackageName(pkg);

    if (pkg === "standard") setPrice(19);
    if (pkg === "featured") setPrice(49);
    if (pkg === "premium") setPrice(99);
  }, []);

  function pay() {
    window.location.href = "/sell/onboarding/payment-confirmation";
  }

  if (!packageName) {
    return (
      <div style={{ padding: "40px" }}>
        <h1>Loading checkout...</h1>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Checkout</h1>
      <p>Review your order and complete payment.</p>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          maxWidth: "400px"
        }}
      >
        <h2>Selected Package</h2>
        <p style={{ fontSize: "18px", fontWeight: "bold" }}>
          {packageName.charAt(0).toUpperCase() + packageName.slice(1)} Listing
        </p>

        <h2 style={{ marginTop: "20px" }}>Price</h2>
        <p style={{ fontSize: "22px", fontWeight: "bold" }}>£{price}</p>
      </div>

      <button
        onClick={pay}
        style={{
          marginTop: "40px",
          padding: "12px 20px",
          fontSize: "16px"
        }}
      >
        Complete Payment
      </button>
    </div>
  );
}
