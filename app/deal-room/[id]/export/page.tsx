


import Link from "next/link";

export default function DealRoomExportSummary({ params }: any) {
  const { id } = params;

  // Demo-mode data (replace with API later)
  const deal = {
    name: "Café Madrid",
    stage: "Active Negotiation",
    created: "2026-07-20",
    buyer: {
      name: "John Carter",
      email: "john.carter@example.com",
      phone: "+34 600 123 456",
    },
    seller: {
      name: "Maria López",
      email: "maria.lopez@example.com",
      phone: "+34 600 987 654",
    },
    metrics: {
      documents: 12,
      messages: 48,
      tasksCompleted: 7,
      tasksTotal: 12,
    },
    documents: [
      { id: "financial-summary", name: "Financial Summary.xlsx" },
      { id: "lease-agreement", name: "Lease Agreement.pdf" },
      { id: "business-overview", name: "Business Overview.pdf" },
    ],
    activity: [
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

  const percent = Math.round(
    (deal.metrics.tasksCompleted / deal.metrics.tasksTotal) * 100
  );

  return (
    <main className="max-w-7xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2 text-center">
        <h1 className="text-4xl font-bold">Deal Room Export Summary</h1>
        <p className="text-gray-600 text-lg">
          Consolidated summary of all deal room activity.
        </p>
      </header>

      {/* DEAL OVERVIEW */}
      <section className="border rounded-xl p-10 bg-white shadow-sm space-y-6">
        <h2 className="text-3xl font-bold">{deal.name}</h2>

        <p className="text-gray-700 text-lg">
          <strong>Stage:</strong> {deal.stage}
        </p>

        <p className="text-gray-700 text-lg">
          <strong>Created:</strong> {deal.created}
        </p>
      </section>

      {/* BUYER & SELLER */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Buyer */}
        <div className="border rounded-xl p-8 bg-gray-50 shadow-sm space-y-4">
          <h3 className="text-2xl font-bold">Buyer</h3>
          <p className="text-gray-700">
            <strong>Name:</strong> {deal.buyer.name}
          </p>
          <p className="text-gray-700">
            <strong>Email:</strong> {deal.buyer.email}
          </p>
          <p className="text-gray-700">
            <strong>Phone:</strong> {deal.buyer.phone}
          </p>
        </div>

        {/* Seller */}
        <div className="border rounded-xl p-8 bg-gray-50 shadow-sm space-y-4">
          <h3 className="text-2xl font-bold">Seller</h3>
          <p className="text-gray-700">
            <strong>Name:</strong> {deal.seller.name}
          </p>
          <p className="text-gray-700">
            <strong>Email:</strong> {deal.seller.email}
          </p>
          <p className="text-gray-700">
            <strong>Phone:</strong> {deal.seller.phone}
          </p>
        </div>
      </section>

      {/* METRICS */}
      <section className="border rounded-xl p-10 bg-white shadow-sm space-y-10">
        <h3 className="text-2xl font-bold">Key Metrics</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-6 bg-gray-50 rounded-xl shadow-sm text-center">
            <p className="text-5xl font-bold text-blue-600">
              {deal.metrics.documents}
            </p>
            <p className="text-gray-700 text-lg">Documents</p>
          </div>

          <div className="p-6 bg-gray-50 rounded-xl shadow-sm text-center">
            <p className="text-5xl font-bold text-blue-600">
              {deal.metrics.messages}
            </p>
            <p className="text-gray-700 text-lg">Messages</p>
          </div>

          <div className="p-6 bg-gray-50 rounded-xl shadow-sm text-center">
            <p className="text-5xl font-bold text-blue-600">
              {deal.metrics.tasksCompleted}/{deal.metrics.tasksTotal}
            </p>
            <p className="text-gray-700 text-lg">Tasks Completed</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-3">
          <p className="text-gray-700 font-medium">Checklist Progress</p>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-blue-600 h-4"
              style={{ width: `${percent}%` }}
            ></div>
          </div>
          <p className="text-gray-700 text-sm">{percent}% complete</p>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Documents</h2>

        <div className="space-y-4">
          {deal.documents.map((doc) => (
            <div
              key={doc.id}
              className="p-4 border rounded-xl bg-white shadow-sm"
            >
              <p className="text-gray-800 font-medium">{doc.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ACTIVITY HIGHLIGHTS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Activity Highlights</h2>

        {deal.activity.map((item, idx) => (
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

      {/* EXPORT BUTTON */}
      <button
        onClick={() => alert("Demo mode: Export generated!")}
        className="w-full px-10 py-4 bg-green-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-green-700 transition"
      >
        Generate Export Summary (Demo)
      </button>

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
