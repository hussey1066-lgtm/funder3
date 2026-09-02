"use client";
"use client";



import { useState } from "react";

export default function SellerSupportCenter() {
  const [search, setSearch] = useState("");

  const faqs = [
    {
      q: "How do I create a listing?",
      a: "Go to Seller Dashboard → Create Listing and fill out the required details.",
    },
    {
      q: "Why can't buyers see my documents?",
      a: "Some documents require NDA or buyer verification before access is granted.",
    },
    {
      q: "How do I respond to buyer messages?",
      a: "Open your messaging inbox from the Seller Dashboard to reply instantly.",
    },
    {
      q: "How do I edit or remove a listing?",
      a: "Go to Seller Dashboard → My Listings and select Edit or Remove.",
    },
  ];

  const filteredFaqs = faqs.filter((f) =>
    f.q.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Seller Support Center</h1>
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
            href="/seller/support/listings"
            className="block p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">Listings & Publishing</h3>
            <p className="text-gray-700 mt-2">
              Help with creating, editing, and managing listings.
            </p>
          </a>

          <a
            href="/seller/support/messaging"
            className="block p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">Messaging</h3>
            <p className="text-gray-700 mt-2">
              Help with responding to buyers and managing conversations.
            </p>
          </a>

          <a
            href="/seller/support/documents"
            className="block p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">Documents & NDA</h3>
            <p className="text-gray-700 mt-2">
              Help with uploading documents and controlling buyer access.
            </p>
          </a>

          <a
            href="/seller/support/billing"
            className="block p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">Billing & Payments</h3>
            <p className="text-gray-700 mt-2">
              Help with subscriptions, invoices, and payment methods.
            </p>
          </a>

          <a
            href="/seller/support/account"
            className="block p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">Account & Profile</h3>
            <p className="text-gray-700 mt-2">
              Help with login, profile, and business identity.
            </p>
          </a>

          <a
            href="/seller/support/technical"
            className="block p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">Technical Issues</h3>
            <p className="text-gray-700 mt-2">
              Help with browser, device, and performance problems.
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
          href="/seller/support/contact"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl"
        >
          Contact Us
        </a>
      </section>

      <a
        href="/seller/dashboard"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Seller Dashboard
      </a>
    </main>
  );
}
