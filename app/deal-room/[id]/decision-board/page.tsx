"use client";

import { useState } from "react";

export default function DealRoomDecisionBoard({ params }: any) {
  const { id } = params;

  // Demo decisions (replace with API later)
  const initialDecisions = [
    { title: "Approve NDA", status: "Approved" },
    { title: "Finalize contract draft", status: "Pending" },
    { title: "Investor onboarding", status: "In Progress" },
  ];

  const [decisions, setDecisions] = useState(initialDecisions);

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Decision Board</h1>
        <p className="text-gray-600 text-lg">
          Key decisions for deal room {id}.
        </p>
      </header>

      {/* DECISIONS LIST */}
      <section className="space-y-6">
        {decisions.map((d, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex justify-between items-center"
          >
            <span className="text-lg font-semibold">{d.title}</span>
            <span
              className={`px-3 py-1 text-sm rounded-full ${
                d.status === "Approved"
                  ? "bg-green-600 text-white"
                  : d.status === "In Progress"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-300 text-gray-800"
              }`}
            >
              {d.status}
            </span>
          </div>
        ))}
      </section>

      {/* BACK */}
      <a
        href={`/deal-room/${id}/dashboard`}
        className="block text-gray-600 underline text-sm text-center"
      >
        Back to Deal Room Dashboard
      </a>
    </main>
  );
}
