"use client";

import React, { useState } from "react";

export default function BuyerStep2Page() {
  const [type, setType] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Save selection for Step 3
    console.log("Selected type:", type);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block font-medium mb-1">Buyer Type</label>
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border rounded px-3 py-2 w-full"
      >
        <option value="">Select type</option>
        <option value="individual">Individual</option>
        <option value="company">Company</option>
      </select>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Continue
      </button>
    </form>
  );
}
