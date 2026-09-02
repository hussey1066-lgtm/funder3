"use client";
"use client";
"use client";



import { useEffect, useState } from "react";

export default function SellerStep3() {
  const [listingType, setListingType] = useState<string | null>(null);

  useEffect(() => {
    const type = localStorage.getItem("listingType");
    setListingType(type);
  }, []);

  function next() {
    window.location.href = "/sell/onboarding/step-4";
  }

  if (!listingType) {
    return (
      <div style={{ padding: "40px" }}>
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Listing Details</h1>
      <p>Provide the essential details for your listing.</p>

      {listingType === "business" && (
        <>
          <label>Business Name</label>
          <input />

          <label>Sector / Industry</label>
          <input />

          <label>Years Trading</label>
          <input />

          <label>Annual Revenue</label>
          <input />

          <label>Annual Profit</label>
          <input />

          <label>Reason for Selling</label>
          <textarea />
        </>
      )}

      {listingType === "commercial-property" && (
        <>
          <label>Property Type</label>
          <input />

          <label>Size (sq ft / sq m)</label>
          <input />

          <label>Zoning / Usage</label>
          <input />

          <label>Condition</label>
          <input />

          <label>Parking / Access</label>
          <input />
        </>
      )}

      {listingType === "residential-property" && (
        <>
          <label>Bedrooms</label>
          <input />

          <label>Bathrooms</label>
          <input />

          <label>Property Condition</label>
          <input />

          <label>Tenure (Freehold / Leasehold)</label>
          <input />

          <label>Garden / Outdoor Space</label>
          <input />
        </>
      )}

      {listingType === "rental" && (
        <>
          <label>Monthly Rent</label>
          <input />

          <label>Deposit Required</label>
          <input />

          <label>Lease Terms</label>
          <textarea />

          <label>Available From</label>
          <input type="date" />

          <label>Furnished / Unfurnished</label>
          <input />
        </>
      )}

      <button
        onClick={next}
        style={{ marginTop: "30px", padding: "12px 20px" }}
      >
        Continue
      </button>
    </div>
  );
}
