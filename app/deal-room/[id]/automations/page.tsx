"use client";

import { useState } from "react";

export default function DealRoomAutomations({ params }: any) {
  const { id } = params;

  // Demo-mode automations (replace with API later)
  const initialAutomations = [
    { name: "Auto‑send NDA", status: "Active" },
    { name: "Reminder Emails", status: "Paused" },
    { name: "Document Sync", status: "Active" },
  ];

  const [automations, setAutomations] = useState(initialAutomations);

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Automations</h1>
        <p className="text-gray-600 text-lg">
          Manage automations for deal room {id}.
        </p>
      </header>

      {/* AUTOMATIONS LIST */}
      <section className="space-y-6">
        {automations.map((a, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex justify-between items-center"
          >
            <span className="text-lg font-semibold">{a.name}</span>
            <span
              className={`px-3 py-1 text-sm rounded-full ${
                a.status === "Active"
                  ? "bg-green-600 text-white"
                  : "bg-gray-300 text-gray-800"
              }`}
            >
              {a.status}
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
