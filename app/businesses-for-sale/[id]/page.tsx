"use client";

import React from "react";

export default function Page({ params }: { params: any }) {
  const { id } = params as { id: string };

  // Demo listings (replace with your real data)
  const listings = [
    { id: "1", name: "Coffee Shop", price: "$50,000" },
    { id: "2", name: "Bookstore", price: "$80,000" },
    { id: "3", name: "Restaurant", price: "$120,000" },
  ];

  const listing = listings.find((l) => l.id === id);

  if (!listing) {
    return <div className="p-6">Listing not found</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">{listing.name}</h2>
      <p className="text-lg">Price: {listing.price}</p>
      <p className="mt-4">Business ID: {listing.id}</p>
    </div>
  );
}
