"use client";

import Link from "next/link";

export default function DealRoomDashboard({ params }: any) {
  const { id } = params;

  // Demo-mode data (replace with API later)
  const sections = [
    { name: "Analytics", path: "analytics" },
    { name: "Activity", path: "activity" },
    { name: "Audit Log", path: "audit-log" },
    { name: "Checklist", path: "checklist" },
    { name: "Compliance", path: "compliance" },
    { name: "Continuity", path: "continuity" },
    { name: "Automations", path: "automations" },
    { name: "AI Insights", path: "ai-insights" },
  ];

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Dashboard</h1>
        <p className="text-gray-600 text-lg">
          Overview for deal room {id}.
        </p>
      </header>

      {/* SECTIONS GRID */}
      <section className="grid grid-cols-2 gap-6">
        {sections.map((s, idx) => (
          <Link
            key={idx}
            href={`/deal-room/${id}/${s.path}`}
            className="p-6 border rounded-xl bg-white shadow-sm flex flex-col items-center hover:bg-gray-50"
          >
            <span className="text-xl font-semibold">{s.name}</span>
          </Link>
        ))}
      </section>
    </main>
  );
}
