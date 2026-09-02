"use client";
"use client";



import { useState } from "react";

export default function ContactSeller() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function send() {
    alert("Demo mode: Message sent to seller!");
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-12">
      <h1 className="text-4xl font-bold">Contact Seller</h1>
      <p className="text-gray-600 text-lg">
        Send a message to the seller about this business.
      </p>

      <form className="space-y-8">

        {/* Name */}
        <div className="space-y-2">
          <label className="font-semibold">Your Name *</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="e.g. John Doe"
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label className="font-semibold">Email *</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="e.g. john@example.com"
          />
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <label className="font-semibold">Phone Number</label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="Optional"
          />
        </div>

        {/* Message */}
        <div className="space-y-2">
          <label className="font-semibold">Message *</label>
          <textarea
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            className="w-full border rounded-lg p-3 h-32"
            placeholder="Write your message to the seller..."
          />
        </div>

        {/* Send Button */}
        <button
          type="button"
          onClick={send}
          className="w-full px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-blue-700 transition"
        >
          Send Message
        </button>

        {/* Back */}
        <a
          href="/businesses-for-sale"
          className="block text-gray-600 underline text-sm text-center"
        >
          Back to Listings
        </a>
      </form>
    </main>
  );
}
