"use client";

import { useState } from "react";

export default function DealRoomClosingWorkflow({ params }: any) {
  const { id } = params;

  // Demo closing workflow steps (replace with API later)
  const steps = [
    { step: "Finalize contracts", status: "Pending" },
    { step: "Collect signatures", status: "Pending" },
    { step: "Transfer funds", status: "Pending" },
    { step: "Issue closing certificate", status: "Pending" },
  ];

  const [workflow, setWorkflow] = useState(steps);

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Closing Workflow</h1>
        <p className="text-gray-600 text-lg">
          Closing workflow for deal room {id}.
        </p>
      </header>

      {/* WORKFLOW STEPS */}
      <section className="space-y-6">
        {workflow.map((s, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex justify-between items-center"
          >
            <span className="text-lg font-semibold">{s.step}</span>
            <span
              className={`px-3 py-1 text-sm rounded-full ${
                s.status === "Completed"
                  ? "bg-green-600 text-white"
                  : "bg-gray-300 text-gray-800"
              }`}
            >
              {s.status}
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
