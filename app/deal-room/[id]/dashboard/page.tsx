


import Link from "next/link";

export default function DealRoomDashboard({ params }) {
  const { id } = params;

  // Demo-mode data (replace with API later)
  const deal = {
    name: "Café Madrid",
    stage: "Active Negotiation",
    created: "2026-07-20",
    buyer: "John Carter",
    seller: "Maria López",
    documents: [
      { id: "financial-summary", name: "Financial Summary.xlsx" },
      { id: "lease-agreement", name: "Lease Agreement.pdf" },
      { id: "business-overview", name: "Business Overview.pdf" },
    ],
    recentActivity: [
      {
        type: "message",
        actor: "Buyer",
        text: "Looking forward to the call.",
        time: "2026-07-23 17:10",
      },
      {
        type: "document",
        actor: "Seller",
        text: "Uploaded: Lease Agreement.pdf",
        time: "2026-07-23 16:45",
      },
      {
        type: "event",
        actor: "System",
        text: "Call scheduled for July 24 at 15:00.",
        time: "2026-07-22 14:10",
      },
    ],
  };

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Dashboard</h1>
        <p className="text-gray-600 text-lg">
          Overview and quick access for this deal room.
        </p>
      </header>

      {/* DEAL SUMMARY */}
      <section className="border rounded-xl p-8 bg-white shadow-sm space-y-4">
        <h2 className="text-2xl font-bold">{deal.name}</h2>

        <p className="text-gray-700">
          <strong>Stage:</strong> {deal.stage}
        </p>

        <p className="text-gray-700">
          <strong>Created:</strong> {deal.created}
        </p>

        <p className="text-gray-700">
          <strong>Buyer:</strong> {deal.buyer}
        </p>

        <p className="text-gray-700">
          <strong>Seller:</strong> {deal.seller}
        </p>
      </section>

      {/* QUICK ACCESS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href={`/deal-room/${id}/activity`}
          className="p-8 border rounded-xl bg-gray-50 shadow-sm hover:bg-gray-100 transition"
        >
          <h3 className="text-xl font-semibold mb-2">Activity Feed</h3>
          <p className="text-gray-600">Messages, uploads, events.</p>
        </Link>

        <Link
          href={`/deal-room/${id}/documents`}
          className="p-8 border rounded-xl bg-gray-50 shadow-sm hover:bg-gray-100 transition"
        >
          <h3 className="text-xl font-semibold mb-2">Documents</h3>
          <p className="text-gray-600">All shared files.</p>
        </Link>

        <Link
          href={`/deal-room/${id}/messages`}
          className="p-8 border rounded-xl bg-gray-50 shadow-sm hover:bg-gray-100 transition"
        >
          <h3 className="text-xl font-semibold mb-2">Messages</h3>
          <p className="text-gray-600">Conversation with buyer.</p>
        </Link>
      </section>

      {/* RECENT ACTIVITY */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Recent Activity</h2>

        {deal.recentActivity.map((item, idx) => (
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

      {/* DOCUMENTS PREVIEW */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Documents</h2>

        <div className="space-y-4">
          {deal.documents.map((doc) => (
            <Link
              key={doc.id}
              href={`/documents/${doc.id}`}
              className="block p-4 border rounded-xl bg-white shadow-sm hover:bg-gray-50 transition"
            >
              <p className="text-gray-800 font-medium">{doc.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* BACK */}
      <a
        href="/deal-room"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Deal Rooms
      </a>
    </main>
  );
}
