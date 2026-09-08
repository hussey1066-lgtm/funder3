"use client";

import React, { useState, useEffect } from "react";

export default function Page({ params }: { params: any }) {
  const { id } = params as { id: string };

  // Demo listing data (replace with your real fetch logic)
  const [listing, setListing] = useState<{ id: string; name: string; price: string } | null>(null);

  useEffect(() => {
    // Simulate fetch
    const demoListings = [
      { id: "1", name: "Bakery", price: "$40,000" },
      { id: "2", name: "Gym", price: "$75,000" },
    ];
    const found = demoListings.find((l) => l.id === id);
    setListing(found || null);
  }, [id]);

  if (!listing) {
    return <div className="p-6">Listing not found</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Edit Listing: {listing.name}</h2>
      <p className="text-lg">Price: {listing.price}</p>
      {/* Add your edit form here */}
    </div>
  );
}
