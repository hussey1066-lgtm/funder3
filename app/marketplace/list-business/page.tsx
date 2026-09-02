"use client";
"use client";



import { useState } from "react";

export default function ListBusiness() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    location: "",
    revenue: "",
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-20">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">List Your Business</h1>
        <p className="text-gray-600 text-lg">
          Add your business to the Funder Marketplace.
        </p>
      </header>

      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <input
          className="w-full border rounded-xl p-3 text-lg"
          placeholder="Business Name"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
        />

        <input
          className="w-full border rounded-xl p-3 text-lg"
          placeholder="Location"
          value={form.location}
          onChange={(e) => update("location", e.target.value)}
        />

        <input
          type="number"
          className="w-full border rounded-xl p-3 text-lg"
          placeholder="Asking Price (£)"
          value={form.price}
          onChange={(e) => update("price", e.target.value)}
        />

        <input
          className="w-full border rounded-xl p-3 text-lg"
          placeholder="Monthly Revenue"
          value={form.revenue}
          onChange={(e) => update("revenue", e.target.value)}
        />

        <button className="w-full px-10 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition">
          Submit Listing
        </button>
      </section>
    </main>
  );
}
