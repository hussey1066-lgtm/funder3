"use client";
"use client";



import { useState } from "react";

export default function DealRoomMilestones({ params }: any) {
  const { id } = params;

  const initialMilestones = [
    { id: "m1", label: "Buyer Enquiry", done: true },
    { id: "m2", label: "Seller Response", done: true },
    { id: "m3", label: "Financials Shared", done: true },
    { id: "m4", label: "Call Scheduled", done: false },
    { id: "m5", label: "Buyer Offer", done: false },
    { id: "m6", label: "Due Diligence", done: false },
    { id: "m7", label: "Closing", done: false },
  ];

  const [milestones, setMilestones] = useState(initialMilestones);

function toggle(id: string) {
    const updated = milestones.map((m) =>
      m.id === id ? { ...m, done: !m.done } : m
    );
    setMilestones(updated);
  }

  const total = milestones.length;
  const completed = milestones.filter((m) => m.done).length;
  const percent = Math.round((completed / total) * 100);

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">

      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Milestones</h1>
        <p className="text-gray-600 text-lg">
          Milestones progress tracker for this deal room (demo mode).
        </p>
      </header>

      {/* PROGRESS BAR */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Overall Progress</h2>

        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-blue-600 h-4"
            style={{ width: `${percent}%` }}
          ></div>
        </div>

        <p className="text-gray-700 font-medium">
          {completed} of {total} milestones completed ({percent}%)
        </p>
      </section>

      {/* MILESTONES LIST */}
      <section className="space-y-8">
        {milestones.map((m) => (
          <div
            key={m.id}
            className="p-6 border rounded-xl bg-white shadow-sm flex justify-between items-center"
          >
            <div className="space-y-1">
              <h3 className="text-xl font-semibold">{m.label}</h3>
              <p className="text-gray-500 text-sm">
                Demo mode — toggle to simulate progress
              </p>
            </div>

            <button
              onClick={() => toggle(m.id)}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition ${
                m.done
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
            >
              {m.done ? "Completed" : "Mark Complete"}
            </button>
          </div>
        ))}
      </section>

      {/* BACK */}
      <a
        href={`/deal-room/${id}`}
        className="block text-gray-600 underline text-sm text-center"
      >
        Back to Deal Room
      </a>
    </main>
  );
}
