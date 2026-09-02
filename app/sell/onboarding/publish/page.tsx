"use client";
"use client";



import { useEffect, useState } from "react";

export default function PublishPage() {
  const [sellerType, setSellerType] = useState<string | null>(null);
  const [listingType, setListingType] = useState<string | null>(null);
  const [packageName, setPackageName] = useState<string | null>(null);

  useEffect(() => {
    setSellerType(localStorage.getItem("sellerType"));
    setListingType(localStorage.getItem("listingType"));
    setPackageName(localStorage.getItem("listingPackage"));
  }, []);

  function publish() {
    window.location.href = "/sell/onboarding/published";
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Publish Your Listing</h1>
      <p>Review your details and publish your advert.</p>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          maxWidth: "500px"
        }}
      >
        <h2>Summary</h2>

        <p><strong>Seller Type:</strong> {sellerType}</p>
        <p><strong>Listing Type:</strong> {listingType}</p>
        <p><strong>Package:</strong> {packageName}</p>

        <p style={{ marginTop: "20px" }}>
          Your listing will go live immediately and will be visible to buyers.
        </p>
      </div>

      <button
        onClick={publish}
        style={{
          marginTop: "40px",
          padding: "12px 20px",
          fontSize: "16px"
        }}
      >
        Publish Listing
      </button>
    </div>
  );
}
