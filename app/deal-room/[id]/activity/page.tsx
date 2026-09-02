


export default function DealRoomActivity({ params }) {
  const { id } = params;

  // Demo-mode activity (replace with API later)
  const activity = [
    {
      type: "message",
      actor: "Buyer",
      text: "Hi, I'm interested in the business.",
      time: "2026-07-20 10:15",
    },
    {
      type: "message",
      actor: "Seller",
      text: "Thanks for reaching out! Happy to help.",
      time: "2026-07-20 10:18",
    },
    {
      type: "event",
      actor: "System",
      text: "Seller shared financial summary.",
      time: "2026-07-21 09:00",
    },
    {
      type: "document",
      actor: "Seller",
      text: "Uploaded: Financial Summary.xlsx",
      time: "2026-07-21 09:01",
    },
    {
      type: "message",
      actor: "Buyer",
      text: "Can you share monthly revenue?",
      time: "2026-07-21 11:22",
    },
    {
      type: "event",
      actor: "System",
      text: "Call scheduled for July 24 at 15:00.",
      time: "2026-07-22 14:10",
    },
    {
      type: "document",
      actor: "Seller",
      text: "Uploaded: Lease Agreement.pdf",
      time: "2026-07-23 16:45",
    },
    {
      type: "message",
      actor: "Buyer",
      text: "Looking forward to the call.",
      time: "2026-07-23 17:10",
    },
  ];

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Activity</h1>
        <p className="text-gray-600 text-lg">
          Full chronological activity for this deal room.
        </p>
      </header>

      {/* ACTIVITY FEED */}
      <section className="space-y-6">
        {activity.map((item, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex flex-col gap-2"
          >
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

            {/* TYPE BADGE */}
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
