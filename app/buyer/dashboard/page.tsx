"use client";
"use client";



import { useEffect, useState } from "react";

export default function BuyerDashboard() {
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);

  useEffect(() => {
    const submitted = localStorage.getItem("buyer_application_submitted");
    if (submitted) setApplicationSubmitted(true);
  }, []);

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* Header */}
      <section>
        <h1 className="text-4xl font-bold">Buyer Dashboard</h1>
        <p className="text-gray-600 text-lg mt-2">
          Manage your applications, saved listings, and messages.
        </p>
      </section>

      {/* Application Status */}
      <section className="border rounded-xl p-8 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Application Status</h2>

        {applicationSubmitted ? (
          <div className="bg-green-100 text-green-700 p-4 rounded-xl font-medium">
            ✔ Your buyer application is complete.
          </div>
        ) : (
          <div className="bg-yellow-100 text-yellow-700 p-4 rounded-xl font-medium">
            ⚠ You have not submitted a buyer application yet.
          </div>
        )}

        <div className="space-y-3">
          <a
            href="/applications/buyer/step-1"
            className="block w-full bg-blue-600 text-white py-3 rounded-xl text-center font-medium"
          >
            {applicationSubmitted ? "View Application" : "Start Application"}
          </a>
        </div>
      </section>

      {/* Saved Listings */}
      <section className="border rounded-xl p-8 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Saved Listings</h2>
        <p className="text-gray-700">
          Listings you’ve saved will appear here.
        </p>

        <a
          href="/listings"
          className="inline-block bg-gray-100 border px-6 py-3 rounded-xl"
        >
          Browse Listings
        </a>
      </section>

      {/* Messages */}
      <section className="border rounded-xl p-8 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Messages</h2>
        <p className="text-gray-700">
          View conversations with sellers.
        </p>

        <a
          href="/messages"
          className="inline-block bg-gray-100 border px-6 py-3 rounded-xl"
        >
          Go to Inbox
        </a>
      </section>

      {/* Profile */}
      <section className="border rounded-xl p-8 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Your Profile</h2>
        <p className="text-gray-700">
          Update your buyer details and preferences.
        </p>

        <a
          href="/buyer/profile"
          className="inline-block bg-gray-100 border px-6 py-3 rounded-xl"
        >
          View Profile
        </a>
      </section>
    </main>
  );
}
