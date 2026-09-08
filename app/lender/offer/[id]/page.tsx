"use client";

import React from "react";

export default function Page({ params }: { params: any }) {
  const { id } = params as { id: string };

  // Demo offers (replace with your real data)
  const offers = [
    { id: "1", title: "Loan Offer A", amount: "$100,000" },
    { id: "2", title: "Loan Offer B", amount: "$250,000" },
  ];

  const offer = offers.find((o) => o.id === id);

  if (!offer) {
    return <div className="p-6">Offer not found</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">{offer.title}</h2>
      <p className="text-lg">Amount: {offer.amount}</p>
      <p className="mt-4">Offer ID: {offer.id}</p>
    </div>
  );
}
