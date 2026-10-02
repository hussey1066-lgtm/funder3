"use client";

import { useState } from "react";

export default function DealRoomChecklist({ params }: any) {
  const { id } = params;

  // Demo checklist tasks (replace with API later)
  const initialTasks = [
    { task: "Upload NDA", done: true },
    { task: "Share financials", done: false },
    { task: "Schedule investor call", done: false },
    { task: "Approve contract", done: false },
  ];

  const [tasks, setTasks] = useState(initialTasks);

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Checklist</h1>
        <p className="text-gray-600 text-lg">
          Checklist for deal room {id}.
        </p>
      </header>

      {/* TASKS LIST */}
      <section className="space-y-6">
        {tasks.map((t, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex justify-between items-center"
          >
            <span className="text-lg font-semibold">{t.task}</span>
            <span
              className={`px-3 py-1 text-sm rounded-full ${
                t.done ? "bg-green-600 text-white" : "bg-gray-300 text-gray-800"
              }`}
            >
              {t.done ? "Done" : "Pending"}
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
