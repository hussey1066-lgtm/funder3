"use client";

export default function DealRoomAuditTrail({ params }: any) {
  const { id } = params;

  // Demo audit trail (replace with API later)
  const trail = [
    { actor: "System", time: "2026-09-08 09:00", action: "Deal room created" },
    { actor: "Alice", time: "2026-09-08 09:15", action: "Uploaded financial report" },
    { actor: "Bob", time: "2026-09-08 09:30", action: "Edited contract draft" },
    { actor: "Charlie", time: "2026-09-08 10:00", action: "Approved budget" },
  ];

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Audit Trail</h1>
        <p className="text-gray-600 text-lg">
          Full audit trail for deal room {id}.
        </p>
      </header>

      {/* AUDIT TRAIL LIST */}
      <section className="space-y-6">
        {trail.map((entry, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex flex-col gap-2"
          >
            <div className="flex justify-between">
              <span className="font-semibold">{entry.actor}</span>
              <span className="text-gray-500 text-sm">{entry.time}</span>
            </div>
            <div className="text-lg text-gray-800">{entry.action}</div>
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
