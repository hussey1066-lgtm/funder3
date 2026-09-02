"use client";
"use client";



import { useState } from "react";

export default function BuyerSupportCenter() {
  const [search, setSearch] = useState("");

  const faqs = [
    {
      q: "How do I contact a seller?",
      a: "You can message sellers directly from any listing or from your inbox.",
    },
    {
      q: "How do I update my buyer profile?",
      a: "Go to Buyer Dashboard → Profile to edit your acquisition preferences.",
    },
    {
      q: "Why can't I see financial documents?",
      a: "Some sellers require verification before sharing sensitive documents.",
    },
    {
      q: "How do I save a listing?",
      a: "Click the Save button on any listing to add it to your Saved Listings.",
    },
  ];

  const filteredFaqs = faqs.filter((f) =>
    f.q.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Support Center</h1>
        <p className="text-gray-600 text-lg mt-2">
          Find answers, get help, or contact our support team.
        </p>
      </section>

      {/* Search */}
      <section>
        <input
          className="w-full border rounded-xl p-4"
          placeholder="Search for help..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      {/* FAQ Section */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Frequently Asked Questions</h2>

        {filteredFaqs.length === 0 && (
          <p className="text-gray-500">No results found.</p>
        )}

        {filteredFaqs.map((f, i) => (
          <div
            key={i}
            className="border rounded-xl p-6 bg-white shadow-sm"
          >
            <h3 className="text-xl font-semibold">{f.q}</h3>
            <p className="text-gray-700 mt-2">{f.a}</p>
          </div>
        ))}
      </section>

      {/* Support Categories */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Support Categories</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a
            href="/buyer/support/account"
            className="block p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">Account & Profile</h3>
            <p className="text-gray-700 mt-2">
              Help with login, profile, and settings.
            </p>
          </a>

          <a
            href="/buyer/support/listings"
            className="block p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">Listings & Searches</h3>
            <p className="text-gray-700 mt-2">
              Help with browsing and saving listings.
            </p>
          </a>

          <a
            href="/buyer/support/messaging"
            className="block p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">Messaging</h3>
            <p className="text-gray-700 mt-2">
              Help with contacting sellers and managing conversations.
            </p>
          </a>

          <a
            href="/buyer/support/billing"
            className="block p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">Billing & Payments</h3>
            <p className="text-gray-700 mt-2">
              Help with invoices, subscriptions, and payment methods.
            </p>
          </a>
        </div>
      </section>

      {/* Contact Support */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Contact Support</h2>

        <p className="text-gray-700">
          If you need direct assistance, our team is here to help.
        </p>

        <a
          href="/buyer/support/contact"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl"
        >
          Contact Us
        </a>
      </section>

      <a
        href="/buyer/dashboard"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Dashboard
      </a>
    </main>
  );
}
