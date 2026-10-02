"use client";

export default async function DealRoomActivity({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const activity = [
    { actor: "Alice", time: "2026-09-08 09:00", type: "message", text: "Sent initial proposal" },
    { actor: "Bob", time: "2026-09-08 09:30", type: "document", text: "Uploaded contract draft" },
    { actor: "Charlie", time: "2026-09-08 10:00", type: "approval", text: "Approved budget" },
  ];

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Activity</h1>
        <p className="text-gray-600 text-lg">Full chronological activity for this deal room {id}.</p>
      </header>

      <section className="space-y-6">
        {activity.map((item, idx) => (
          <div key={idx} className="p-6 border rounded-xl bg-white shadow-sm flex flex-col gap-2">
            <div className="flex justify-between">
              <span className="font-semibold">{item.actor}</span>
              <span className="text-gray-500 text-sm">{item.time}</span>
            </div>
            <div
              className={`text-lg ${
                item.type === "message"
                  ? "text-gray-800"
                  : item.type === "document"
                  ? "text-blue-600 font-semibold"
                  : "text-green-700 font-semibold"
              }`}
            >
              {item.text}
            </div>
            <span
              className={`self-start px-3 py-1 text-sm rounded-full ${
                item.type === "message"
                  ? "bg-gray-200 text-gray-800"
                  : item.type === "document"
                  ? "bg-blue-600 text-white"
                  : "bg-green-600 text-white"
              }`}
            >
              {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
            </span>
          </div>
        ))}
      </section>

      <a
        href={`/deal-room/${id}/dashboard`}
        className="block text-gray-600 underline text-sm text-center"
      >
        Back to Deal Room Dashboard
      </a>
    </main>
  );
}
