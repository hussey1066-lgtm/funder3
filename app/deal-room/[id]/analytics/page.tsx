"use client";

export default function DealRoomAnalytics({ params }: any) {
  const { id } = params;

  // Demo-mode analytics (replace with API later)
  const analytics = [
    { metric: "Total Investors", value: 12 },
    { metric: "Documents Shared", value: 34 },
    { metric: "Messages Exchanged", value: 87 },
    { metric: "Approvals", value: 5 },
  ];

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Analytics</h1>
        <p className="text-gray-600 text-lg">
          Key analytics for deal room {id}.
        </p>
      </header>

      {/* ANALYTICS GRID */}
      <section className="grid grid-cols-2 gap-6">
        {analytics.map((a, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex flex-col items-center"
          >
            <span className="text-2xl font-bold">{a.value}</span>
            <span className="text-gray-600">{a.metric}</span>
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
