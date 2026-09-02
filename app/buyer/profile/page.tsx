"use client";
"use client";



import { useEffect, useState } from "react";

export default function BuyerProfile() {
  const [step1, setStep1] = useState<any>(null);
  const [step3, setStep3] = useState<any>(null);
  const [type, setType] = useState<string | null>(null);

  useEffect(() => {
    const s1 = localStorage.getItem("buyerStep1");
    const s3 = localStorage.getItem("buyerStep3");
    const t = localStorage.getItem("buyerOpportunityType");

    if (s1) setStep1(JSON.parse(s1));
    if (s3) setStep3(JSON.parse(s3));
    setType(t);
  }, []);

  if (!step1 || !type) {
    return (
      <main className="max-w-4xl mx-auto py-20 px-6">
        <h1 className="text-3xl font-bold">Loading profile...</h1>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-12">
      <section>
        <h1 className="text-4xl font-bold">Buyer Profile</h1>
        <p className="text-gray-600 text-lg mt-2">
          Your acquisition preferences and personal details.
        </p>
      </section>

      <section className="border rounded-xl p-6 bg-white shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">Personal Details</h2>

        <p><strong>Buyer Type:</strong> {step1.buyerType}</p>
        <p><strong>Name:</strong> {step1.fullName}</p>
        <p><strong>Email:</strong> {step1.email}</p>
        <p><strong>Phone:</strong> {step1.phone}</p>
        <p><strong>Location:</strong> {step1.location}</p>
        <p><strong>Budget:</strong> €{step1.budget}</p>
        <p><strong>Experience:</strong> {step1.experience}</p>
        <p><strong>Preferred Sectors:</strong> {step1.sectors}</p>

        <a
          href="/applications/buyer/step-1"
          className="inline-block mt-6 px-5 py-2 bg-blue-600 text-white rounded-lg"
        >
          Edit Details
        </a>
      </section>

      <section className="border rounded-xl p-6 bg-white shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">Opportunity Type</h2>
        <p className="text-lg">{type}</p>

        <a
          href="/applications/buyer/step-2"
          className="inline-block mt-6 px-5 py-2 bg-blue-600 text-white rounded-lg"
        >
          Change Opportunity Type
        </a>
      </section>

      {step3 && (
        <section className="border rounded-xl p-6 bg-white shadow-sm">
          <h2 className="text-2xl font-semibold mb-4">Requirements</h2>

          {type === "business" && (
            <>
              <p><strong>Min Revenue:</strong> {step3.minRevenue}</p>
              <p><strong>Max Revenue:</strong> {step3.maxRevenue}</p>
              <p><strong>Min Profit:</strong> {step3.minProfit}</p>
              <p><strong>Max Profit:</strong> {step3.maxProfit}</p>
            </>
          )}

          {type === "commercial-property" && (
            <>
              <p><strong>Min Size:</strong> {step3.propertySize}</p>
            </>
          )}

          {type === "residential-property" && (
            <>
              <p><strong>Bedrooms:</strong> {step3.bedrooms}</p>
              <p><strong>Bathrooms:</strong> {step3.bathrooms}</p>
            </>
          )}

          {type === "rental-investment" && (
            <>
              <p><strong>Target Yield:</strong> {step3.rentalYield}%</p>
            </>
          )}

          <a
            href="/applications/buyer/step-3"
            className="inline-block mt-6 px-5 py-2 bg-blue-600 text-white rounded-lg"
          >
            Edit Requirements
          </a>
        </section>
      )}

      <a
        href="/buyer/dashboard"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Dashboard
      </a>
    </main>
  );
}
