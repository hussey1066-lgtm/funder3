"use client";

import { useState } from "react";

// ✅ Define form type
type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function ContactSellerPage() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  // ✅ Explicitly typed update function
  function updateField(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit() {
    alert(`Message sent to seller: ${form.name} (${form.email})`);
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-10">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Contact Seller</h1>
        <p className="text-gray-600 text-lg">
          Send a message to the seller about this listing.
        </p>
      </header>

      {/* FORM */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <div className="space-y-4">
          <input
            className="w-full border rounded-xl p-3"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
          />
          <input
            className="w-full border rounded-xl p-3"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
          />
          <textarea
            className="w-full border rounded-xl p-3"
            placeholder="Your Message"
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
          />
          <button
            onClick={handleSubmit}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </div>
      </section>

      {/* BACK */}
      <a
        href="/marketplace"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Marketplace
      </a>
    </main>
  );
}
