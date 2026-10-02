"use client";

import { useState } from "react";

// ✅ Define form type
type FormData = {
  title: string;
  price: string;
  industry: string;
  location: string;
  description: string;
};

export default function ListBusinessPage() {
  const [form, setForm] = useState<FormData>({
    title: "",
    price: "",
    industry: "",
    location: "",
    description: "",
  });

  // ✅ Explicitly typed update function
  function update(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit() {
    alert(`Business "${form.title}" listed successfully!`);
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-10">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">List Your Business</h1>
        <p className="text-gray-600 text-lg">
          Add a new business listing to the marketplace.
        </p>
      </header>

      {/* FORM */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <div className="space-y-4">
          <input
            className="w-full border rounded-xl p-3"
            placeholder="Business Title"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
          />
          <input
            className="w-full border rounded-xl p-3"
            placeholder="Price"
            value={form.price}
            onChange={(e) => update("price", e.target.value)}
          />
          <input
            className="w-full border rounded-xl p-3"
            placeholder="Industry"
            value={form.industry}
            onChange={(e) => update("industry", e.target.value)}
          />
          <input
            className="w-full border rounded-xl p-3"
            placeholder="Location"
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
          />
          <textarea
            className="w-full border rounded-xl p-3"
            placeholder="Description"
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
          />
          <button
            onClick={handleSubmit}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition"
          >
            Submit Listing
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
