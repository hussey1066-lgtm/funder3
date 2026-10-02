


import Link from "next/link";

export default function DealRoomSummary({ params }: any) {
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
  };

  const percent = Math.round(
    (deal.metrics.tasksCompleted / deal.metrics.tasksTotal) * 100
  );

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Summary</h1>
        <p className="text-gray-600 text-lg">
          Executive overview of this deal room.
        </p>
      </header>

      {/* DEAL SUMMARY */}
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

      {/* QUICK ACCESS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href={`/deal-room/${id}/documents`}
          className="p-8 border rounded-xl bg-gray-50 shadow-sm hover:bg-gray-100 transition"
        >
          <h3 className="text-xl font-semibold mb-2">Documents</h3>
          <p className="text-gray-600">View all shared files.</p>
        </Link>

        <Link
          href={`/deal-room/${id}/messages`}
          className="p-8 border rounded-xl bg-gray-50 shadow-sm hover:bg-gray-100 transition"
        >
          <h3 className="text-xl font-semibold mb-2">Messages</h3>
          <p className="text-gray-600">View all conversations.</p>
        </Link>

        <Link
          href={`/deal-room/${id}/checklist`}
          className="p-8 border rounded-xl bg-gray-50 shadow-sm hover:bg-gray-100 transition"
        >
          <h3 className="text-xl font-semibold mb-2">Checklist</h3>
          <p className="text-gray-600">View tasks and progress.</p>
        </Link>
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
