"use client";

import { useState } from "react";

export default function DealRoomClosingChecklist({ params }: any) {
  const { id } = params;

  // Demo closing checklist sections (replace with API later)
  const initialSections = [
    { section: "Legal Documents", done: true },
    { section: "Investor Approvals", done: false },
    { section: "Final Payments", done: false },
    { section: "Certificates Issued", done: false },
  ];

  const [sections, setSections] = useState(initialSections);

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Closing Checklist</h1>
        <p className="text-gray-600 text-lg">
          Closing checklist for deal room {id}.
        </p>
      </header>

      {/* SECTIONS LIST */}
      <section className="space-y-6">
        {sections.map((s, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex justify-between items-center"
          >
            <span className="text-lg font-semibold">{s.section}</span>
            <span
              className={`px-3 py-1 text-sm rounded-full ${
                s.done ? "bg-green-600 text-white" : "bg-gray-300 text-gray-800"
              }`}
            >
              {s.done ? "Done" : "Pending"}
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
