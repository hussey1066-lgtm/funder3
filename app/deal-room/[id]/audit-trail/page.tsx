


export default function DealRoomAuditTrail({ params }) {
  const { id } = params;

  // Demo audit trail (replace with API later)
  const trail = [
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
      action: "Responded to buyer message",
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
      action: "Scheduled negotiation call",
      time: "2026-07-22 14:10",
      type: "call",
    },
    {
      actor: "Buyer",
      action: "Submitted revised offer (£250,000)",
      time: "2026-07-23 12:10",
      type: "offer",
    },
    {
      actor: "Seller",
      action: "Accepted revised offer",
      time: "2026-07-23 12:45",
      type: "offer",
    },
    {
      actor: "System",
      action: "Closing workflow started",
      time: "2026-07-24 09:00",
      type: "system",
    },
    {
      actor: "Buyer",
      action: "Signed Purchase Agreement",
      time: "2026-07-24 10:15",
      type: "legal",
    },
    {
      actor: "Seller",
      action: "Signed Purchase Agreement",
      time: "2026-07-24 10:20",
      type: "legal",
    },
    {
      actor: "System",
      action: "Funds transfer confirmed",
      time: "2026-07-24 11:00",
      type: "financial",
    },
    {
      actor: "System",
      action: "Closing certificate generated",
      time: "2026-07-24 11:05",
      type: "certificate",
    },
    {
      actor: "Seller",
      action: "Uploaded Operational Procedures Manual",
      time: "2026-07-25 09:30",
      type: "handover",
    },
    {
      actor: "Buyer",
      action: "Completed employee onboarding tasks",
      time: "2026-07-25 15:00",
      type: "onboarding",
    },
    {
      actor: "System",
      action: "Deal room archived",
      time: "2026-07-26 08:00",
      type: "system",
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
      case "offer":
        return "bg-pink-600 text-white";
      case "legal":
        return "bg-yellow-600 text-white";
      case "financial":
        return "bg-indigo-600 text-white";
      case "certificate":
        return "bg-teal-600 text-white";
      case "handover":
        return "bg-gray-700 text-white";
      case "onboarding":
        return "bg-lime-600 text-white";
      case "system":
        return "bg-black text-white";
      default:
        return "bg-gray-600 text-white";
    }
  }

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Audit Trail</h1>
        <p className="text-gray-600 text-lg">
          Full chronological audit of all actions in this deal room.
        </p>
      </header>

      {/* AUDIT LIST */}
      <section className="space-y-8">
        {trail.map((entry, idx) => (
          <div
            key={idx}
            className="p-8 border rounded-xl bg-white shadow space-y-4"
          >
            <div className="flex justify-between">
              <span className="font-semibold text-lg">{entry.actor}</span>
              <span className="text-gray-500 text-sm">{entry.time}</span>
            </div>

            <p className="text-gray-800">{entry.action}</p>

            <span
              className={`px-4 py-1 rounded-full text-sm ${badge(entry.type)}`}
            >
              {entry.type.toUpperCase()}
            </span>
          </div>
        ))}
      </section>

      {/* BACK */}
      <a
        href={`/deal-room/${id}/dashboard`}
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Deal Room Dashboard
      </a>
    </main>
  );
}
