"use client";
"use client";



import { useState, useEffect } from "react";

export default function Page({ params }) {
  const { id } = params;

  // Demo listing data
  const demoListings = {
    "1": {
      title: "Coffee Shop",
      price: 90000,
      location: "Murcia",
      description:
        "A profitable coffee shop located in a high‑traffic area. Strong daily footfall and loyal customer base.",
      revenue: 180000,
      profit: 45000,
    },
    "2": {
      title: "Retail Store",
      price: 120000,
      location: "Alicante",
      description:
        "Established retail store with consistent monthly revenue. Located in a busy commercial district.",
      revenue: 240000,
      profit: 60000,
    },
    "3": {
      title: "Gym",
      price: 75000,
      location: "Valencia",
      description:
        "Fully equipped gym with active memberships. Great location and strong recurring revenue.",
      revenue: 150000,
      profit: 30000,
    },
  };

  const [form, setForm] = useState({
    title: "",
    price: "",
    location: "",
    description: "",
    revenue: "",
    profit: "",
  });

  useEffect(() => {
    const listing = demoListings[id];
    if (listing) {
      setForm(listing);
    }
  }, [id]);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function save() {
    alert("Demo mode: Listing saved!");
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-12">
      <h1 className="text-4xl font-bold">Edit Listing</h1>
      <p className="text-gray-600 text-lg">
        Edit your business listing details.
      </p>

      <form className="space-y-8">

        {/* Title */}
        <div className="space-y-2">
          <label className="font-semibold">Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="font-semibold">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full border rounded-lg p-3 h-32"
          />
        </div>

        {/* Price */}
        <div className="space-y-2">
          <label className="font-semibold">Asking Price (€)</label>
          <input
            type="number"
            value={form.price}
            onChange={(e) => updateField("price", e.target.value)}
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Location */}
        <div className="space-y-2">
          <label className="font-semibold">Location</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => updateField("location", e.target.value)}
            className="w-full border rounded-lg p-3"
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
          />
        </div>

        {/* Save Button */}
        <button
          type="button"
          onClick={save}
          className="w-full px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-blue-700 transition"
        >
          Save Changes
        </button>

        {/* Cancel */}
        <a
          href={`/dashboard/seller/listings/${id}`}
          className="block text-gray-600 underline text-sm text-center"
        >
          Cancel
        </a>
      </form>
    </main>
  );
}
