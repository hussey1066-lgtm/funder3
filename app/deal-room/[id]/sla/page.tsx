


export default function DealRoomSLA({ params }) {
  const { id } = params;

  // Demo-mode SLA data (replace with API later)
  const sla = {
    overallScore: 86, // %
    buyerResponseTime: "1h 05m",
    sellerResponseTime: "2h 14m",
    documentTurnaround: "6h 30m",
    checklistCompletionSpeed: "1.8 days avg",
    complianceReactionTime: "45m",
    breaches: [
      {
        type: "seller-response",
        text: "Seller response exceeded 24h SLA",
        level: "medium",
        time: "2026-07-21 18:10",
      },
      {
        type: "document-turnaround",
        text: "Document upload delayed beyond SLA",
        level: "high",
        time: "2026-07-22 09:30",
      },
    ],
  };

  function badge(level) {
    switch (level) {
      case "high":
        return "bg-red-600 text-white";
      case "medium":
        return "bg-orange-600 text-white";
      case "low":
        return "bg-green-600 text-white";
      default:
        return "bg-gray-600 text-white";
    }
  }

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">SLA Performance</h1>
        <p className="text-gray-600 text-lg">
          Service-level performance metrics for this deal room.
        </p>
      </header>

      {/* OVERALL SCORE */}
      <section className="p-10 border rounded-xl bg-white shadow text-center space-y-4">
        <h2 className="text-2xl font-bold">Overall SLA Score</h2>
        <p className="text-6xl font-bold text-blue-600">{sla.overallScore}%</p>
        <p className="text-gray-700">
          Score based on responsiveness, turnaround, compliance reaction, and
          checklist speed.
        </p>
      </section>

      {/* SLA METRICS GRID */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="p-10 border rounded-xl bg-white shadow space-y-4">
          <h3 className="text-xl font-bold">Buyer Response Time</h3>
          <p className="text-4xl font-bold text-blue-600">
            {sla.buyerResponseTime}
          </p>
          <p className="text-gray-700">Average time for buyer to reply.</p>
        </div>

        <div className="p-10 border rounded-xl bg-white shadow space-y-4">
          <h3 className="text-xl font-bold">Seller Response Time</h3>
          <p className="text-4xl font-bold text-blue-600">
            {sla.sellerResponseTime}
          </p>
          <p className="text-gray-700">Average time for seller to reply.</p>
        </div>

        <div className="p-10 border rounded-xl bg-white shadow space-y-4">
          <h3 className="text-xl font-bold">Document Turnaround</h3>
          <p className="text-4xl font-bold text-blue-600">
            {sla.documentTurnaround}
          </p>
          <p className="text-gray-700">
            Average time for seller to upload requested documents.
          </p>
        </div>

        <div className="p-10 border rounded-xl bg-white shadow space-y-4">
          <h3 className="text-xl font-bold">Checklist Completion Speed</h3>
          <p className="text-4xl font-bold text-blue-600">
            {sla.checklistCompletionSpeed}
          </p>
          <p className="text-gray-700">
            Average time for buyer to complete checklist tasks.
          </p>
        </div>

        <div className="p-10 border rounded-xl bg-white shadow space-y-4 md:col-span-2">
          <h3 className="text-xl font-bold">Compliance Reaction Time</h3>
          <p className="text-4xl font-bold text-blue-600">
            {sla.complianceReactionTime}
          </p>
          <p className="text-gray-700">
            Average time to respond to compliance alerts.
          </p>
        </div>
      </section>

      {/* SLA BREACHES */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">SLA Breaches</h2>

        {sla.breaches.map((b, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm space-y-2"
          >
            <div className="flex justify-between">
              <span className="font-semibold">{b.text}</span>
              <span className="text-gray-500 text-sm">{b.time}</span>
            </div>

            <span className={`px-3 py-1 rounded-full ${badge(b.level)}`}>
              {b.level.toUpperCase()}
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
