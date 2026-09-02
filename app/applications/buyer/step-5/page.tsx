"use client";
"use client";



import { useEffect, useState } from "react";

export default function BuyerStep5() {
  const [step1, setStep1] = useState<any>(null);
  const [step3, setStep3] = useState<any>(null);
  const [opportunityType, setOpportunityType] = useState<string | null>(null);

  useEffect(() => {
    const s1 = localStorage.getItem("buyerStep1");
    const s3 = localStorage.getItem("buyerStep3");
    const type = localStorage.getItem("buyerOpportunityType");

    if (s1) setStep1(JSON.parse(s1));
    if (s3) setStep3(JSON.parse(s3));
    setOpportunityType(type);
  }, []);

  function submit() {
    window.location.href = "/applications/buyer/confirmation";
  }

  if (!step1 || !step3 || !opportunityType) {
    return (
      <div style={{ padding: "40px" }}>
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Review Your Application</h1>
      <p>Check your details before submitting your acquisition profile.</p>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          maxWidth: "600px"
        }}
      >
        <h2>Buyer Details</h2>
        <p><strong>Type:</strong> {step1.buyerType}</p>
        <p><strong>Name:</strong> {step1.fullName}</p>
        <p><strong>Email:</strong> {step1.email}</p>
        <p><strong>Phone:</strong> {step1.phone}</p>
        <p><strong>Location:</strong> {step1.location}</p>
        <p><strong>Budget:</strong> €{step1.budget}</p>
        <p><strong>Experience:</strong> {step1.experience}</p>
        <p><strong>Preferred Sectors:</strong> {step1.sectors}</p>

        <h2 style={{ marginTop: "30px" }}>Opportunity Type</h2>
        <p>{opportunityType}</p>

        <h2 style={{ marginTop: "30px" }}>Requirements</h2>

        {opportunityType === "business" && (
          <>
            <p><strong>Min Revenue:</strong> {step3.minRevenue}</p>
            <p><strong>Max Revenue:</strong> {step3.maxRevenue}</p>
            <p><strong>Min Profit:</strong> {step3.minProfit}</p>
            <p><strong>Max Profit:</strong> {step3.maxProfit}</p>
          </>
        )}

        {opportunityType === "commercial-property" && (
          <>
            <p><strong>Min Size:</strong> {step3.propertySize}</p>
          </>
        )}

        {opportunityType === "residential-property" && (
          <>
            <p><strong>Bedrooms:</strong> {step3.bedrooms}</p>
            <p><strong>Bathrooms:</strong> {step3.bathrooms}</p>
          </>
        )}

        {opportunityType === "rental-investment" && (
          <>
            <p><strong>Target Yield:</strong> {step3.rentalYield}%</p>
          </>
        )}
      </div>

      <button
        onClick={submit}
        style={{
          marginTop: "40px",
          padding: "12px 20px",
          fontSize: "16px"
        }}
      >
        Submit Application
      </button>
    </div>
  );
}
