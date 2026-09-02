"use client";
"use client";



import { useEffect } from "react";

export default function BuyerApplicationSuccess() {
  useEffect(() => {
    // Clear temporary application data
    localStorage.removeItem("buyer_step_1");
    localStorage.removeItem("buyer_step_2");
    localStorage.removeItem("buyer_step_3");
  }, []);

  return (
    <main className="max-w-3xl mx-auto py-20 px-6 space-y-16">
      <section className="text-center space-y-6">
        <h1 className="text-4xl font-bold">Application Submitted</h1>
        <p className="text-gray-600 text-lg">
          Your buyer application has been successfully submitted.  
          Sellers will now be able to view your profile and requirements.
        </p>

        <div className="mt-10">
          <div className="inline-block bg-green-100 text-green-700 px-6 py-3 rounded-xl font-medium">
            ✔ Application Complete
          </div>
        </div>
      </section>

      <section className="border rounded-xl p-8 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">What Happens Next?</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Your profile is now visible to sellers.</li>
          <li>You will receive recommendations based on your criteria.</li>
          <li>You can start browsing listings immediately.</li>
          <li>Sellers may contact you directly through messaging.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <a
          href="/buyer/dashboard"
          className="block w-full text-center bg-blue-600 text-white py-3 rounded-xl font-medium"
        >
          Go to Buyer Dashboard
        </a>

        <a
          href="/listings"
          className="block w-full text-center bg-gray-100 border py-3 rounded-xl"
        >
          Browse Listings
        </a>

        <a
          href="/buyer/profile"
          className="block w-full text-center bg-gray-100 border py-3 rounded-xl"
        >
          View Your Profile
        </a>
      </section>
    </main>
  );
}
