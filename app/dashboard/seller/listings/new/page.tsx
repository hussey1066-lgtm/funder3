"use client";
"use client";



import { useState } from "react";

export default function Page() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    location: "",
    description: "",
    revenue: "",
    profit: "",
  });

function updateField(field: string, value: string) {
  setForm((prev) => ({ ...prev, [field]: value }));
}

  function save() {
    alert("Demo mode: Listing created!");
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-12">
      <h1 className="text-4xl font-bold">Create New Listing</h1>
      <p className="text-gray-600 text-lg">
        Create a new business listing.
      </p>

      <form className="space-y-8">

        {/* Title */}
        <div className="space-y-2">
          <label className="font-semibold">Title *</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="e.g. Coffee Shop"
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="font-semibold">Description *</label>
          <textarea
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full border rounded-lg p-3 h-32"
            placeholder="Describe the business..."
          />
        </div>

        {/* Price */}
        <div className="space-y-2">
          <label className="font-semibold">Asking Price (€) *</label>
          <input
            type="number"
            value={form.price}
            onChange={(e) => updateField("price", e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="e.g. 90000"
          />
        </div>

        {/* Location */}
        <div className="space-y-2">
          <label className="font-semibold">Location *</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => updateField("location", e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="e.g. Murcia"
          />
        </div>

        {/* Revenue */}
        <div className="space-y-2">
          <label className="font-semibold">Annual Revenue (€)</label>
          <input
            type="number"
            value={form.revenue}
            onChange={(e) => updateField("revenue", e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="e.g. 180000"
          />
        </div>

        {/* Profit */}
        <div className="space-y-2">
          <label className="font-semibold">Annual Profit (€)</label>
          <input
            type="number"
            value={form.profit}
            onChange={(e) => updateField("profit", e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="e.g. 45000"
          />
        </div>

        {/* Save Button */}
        <button
          type="button"
          onClick={save}
          className="w-full px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-blue-700 transition"
        >
          Create Listing
        </button>

        {/* Cancel */}
        <a
          href="/dashboard/seller/listings"
          className="block text-gray-600 underline text-sm text-center"
        >
          Cancel
        </a>
      </form>
    </main>
  );
}
