"use client";

import { useState } from "react";

// ✅ Define Listing type
type Listing = {
  id: string;
  title: string;
  price: number;
  industry: string;
  location: string;
};

export default function BuyerMatchPage() {
  // Demo buyer profile (replace with API later)
  const buyer = {
    id: "demo-buyer",
    name: "John Carter",
    budget: "100000",
    industry: "Food & Beverage",
    location: "Madrid",
  };

  // Demo listings (replace with API later)
  const listings: Listing[] = [
    {
      id: "l1",
      title: "Coffee Shop",
      price: 50000,
      industry: "Food & Beverage",
      location: "Madrid",
    },
    {
      id: "l2",
      title: "Tech Startup",
      price: 200000,
      industry: "Technology",
      location: "Barcelona",
    },
    {
      id: "l3",
      title: "Bakery",
      price: 75000,
      industry: "Food & Beverage",
      location: "Valencia",
    },
    {
      id: "l4",
      title: "Gym",
      price: 120000,
      industry: "Health & Fitness",
      location: "Madrid",
    },
  ];

  // ✅ Explicitly typed scoring function
  function scoreMatch(listing: Listing): number {
    let score = 0;
    if (buyer.budget && Number(buyer.budget) >= listing.price) score += 30;
    if (buyer.industry && buyer.industry === listing.industry) score += 40;
    if (buyer.location && buyer.location === listing.location) score += 30;
    return score;
  }

  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Buyer Match</h1>
        <p className="text-gray-600 text-lg">
          Matching buyer profile with marketplace listings.
        </p>
      </header>

      {/* BUYER PROFILE */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">Buyer Profile</h2>
        <p className="text-gray-800">Name: {buyer.name}</p>
        <p className="text-gray-800">Budget: €{buyer.budget}</p>
        <p className="text-gray-800">Industry: {buyer.industry}</p>
        <p className="text-gray-800">Location: {buyer.location}</p>
      </section>

      {/* LISTINGS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Marketplace Listings</h2>
        <div className="space-y-4">
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="p-6 bg-gray-50 border rounded-xl shadow-sm space-y-2"
            >
              <p className="text-xl font-semibold">{listing.title}</p>
              <p className="text-gray-800">Price: €{listing.price}</p>
              <p className="text-gray-800">Industry: {listing.industry}</p>
              <p className="text-gray-800">Location: {listing.location}</p>
              <p className="text-gray-700">
                Match Score: {scoreMatch(listing)}%
              </p>
              <button
                onClick={() => setSelectedListing(listing)}
                className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-xl"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* SELECTED LISTING DETAILS */}
      {selectedListing && (
        <section className="p-10 border rounded-xl bg-white shadow space-y-4">
          <h2 className="text-2xl font-bold">Selected Listing</h2>
          <p className="text-gray-800">Title: {selectedListing.title}</p>
          <p className="text-gray-800">Price: €{selectedListing.price}</p>
          <p className="text-gray-800">Industry: {selectedListing.industry}</p>
          <p className="text-gray-800">Location: {selectedListing.location}</p>
          <p className="text-gray-700">
            Match Score: {scoreMatch(selectedListing)}%
          </p>
        </section>
      )}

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
