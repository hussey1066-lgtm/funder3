


export default function DealRoomAuditLog({ params }) {
  const { id } = params;

  const log = [
    {
      actor: "Buyer",
      action: "Viewed Business Overview.pdf",
      time: "2026-07-20 10:12",
      type: "document",
    },
    {
      actor: "Seller",
      action: "Uploaded Financial Summary.xlsx",
      time: "2026-07-21 09:01",
      type: "document",
    },
    {
      actor: "Buyer",
      action: "Sent message: 'Can you share monthly revenue?'",
      time: "2026-07-21 11:22",
      type: "message",
    },
    {
      actor: "Seller",
      action: "Responded: 'It averages €15,000 per month.'",
      time: "2026-07-21 11:30",
      type: "message",
    },
    {
      actor: "System",
      action: "Buyer permissions updated (documents allowed)",
      time: "2026-07-22 08:45",
      type: "permission",
    },
    {
      actor: "Seller",
      action: "Scheduled call for July 24 at 15:00",
      time: "2026-07-22 14:10",
      type: "call",
    },
    {
      actor: "Buyer",
      action: "Viewed Lease Agreement.pdf",
      time: "2026-07-23 16:50",
      type: "document",
    },
    {
      actor: "Seller",
      action: "Updated document access: Buyer cannot view Financial Summary.xlsx",
      time: "2026-07-23 17:05",
      type: "permission",
    },
  ];

  function badge(type) {
    switch (type) {
      case "document":
        return "bg-blue-600 text-white";
      case "message":
        return "bg-green-600 text-white";
      case "permission":
        return "bg-purple-600 text-white";
      case "call":
        return "bg-orange-600 text-white";
      default:
        return "bg-gray-600 text-white";
    }
  }

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">

      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Audit Log</h1>
        <p className="text-gray-600 text-lg">
          Audit log for this deal room (buyer vs seller, demo mode).
        </p>
      </header>

      {/* AUDIT LOG */}
      <section className="space-y-6">
        {log.map((entry, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex flex-col gap-3"
          >
            <div className="flex justify-between">
              <span className="font-semibold">{entry.actor}</span>
              <span className="text-gray-500 text-sm">{entry.time}</span>
            </div>

            <p className="text-lg text-gray-800">{entry.action}</p>

            <span
              className={`self-start px-3 py-1 text-sm rounded-full ${badge(
                entry.type
              )}`}
            >
              {entry.type.charAt(0).toUpperCase() + entry.type.slice(1)}
            </span>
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
