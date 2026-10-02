


import Link from "next/link";

export default function DealRoomReportingCenter({ params }: any) {
  const { id } = params;

  // Demo-mode reporting data (replace with API later)
  const report = {
    kpis: {
      documents: 12,
      messages: 48,
      activityEvents: 24,
      checklistCompleted: 7,
      checklistTotal: 12,
      buyerEngagement: 82,
      sellerResponsiveness: 74,
    },
    documents: [
      { name: "Financial Summary.xlsx", views: 14 },
      { name: "Lease Agreement.pdf", views: 9 },
      { name: "Business Overview.pdf", views: 17 },
    ],
    messaging: {
      buyerMessages: 32,
      sellerMessages: 16,
      avgResponseTimeSeller: "2h 14m",
      avgResponseTimeBuyer: "1h 05m",
    },
    activity: [
      { type: "document", text: "Uploaded: Lease Agreement.pdf", time: "2026-07-23 16:45" },
      { type: "message", text: "Buyer: Looking forward to the call.", time: "2026-07-23 17:10" },
      { type: "event", text: "Call scheduled for July 24 at 15:00.", time: "2026-07-22 14:10" },
    ],
  };

  const checklistPercent = Math.round(
    (report.kpis.checklistCompleted / report.kpis.checklistTotal) * 100
  );

  return (
    <main className="max-w-7xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2 text-center">
        <h1 className="text-4xl font-bold">Deal Room Reporting Center</h1>
        <p className="text-gray-600 text-lg">
          Comprehensive reporting and insights for this deal room.
        </p>
      </header>

      {/* KPI GRID */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="p-8 bg-white border rounded-xl shadow text-center">
          <p className="text-5xl font-bold text-blue-600">{report.kpis.documents}</p>
          <p className="text-gray-700 text-lg">Documents</p>
        </div>

        <div className="p-8 bg-white border rounded-xl shadow text-center">
          <p className="text-5xl font-bold text-blue-600">{report.kpis.messages}</p>
          <p className="text-gray-700 text-lg">Messages</p>
        </div>

        <div className="p-8 bg-white border rounded-xl shadow text-center">
          <p className="text-5xl font-bold text-blue-600">{report.kpis.activityEvents}</p>
          <p className="text-gray-700 text-lg">Activity Events</p>
        </div>
      </section>

      {/* CHECKLIST REPORT */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Checklist Completion</h2>
        <p className="text-gray-700 text-lg">
          {report.kpis.checklistCompleted} of {report.kpis.checklistTotal} tasks completed ({checklistPercent}%)
        </p>

        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div className="bg-green-600 h-4" style={{ width: `${checklistPercent}%` }}></div>
        </div>
      </section>

      {/* DOCUMENT REPORT */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Document Report</h2>

        <div className="space-y-4">
          {report.documents.map((doc, idx) => (
            <div key={idx} className="p-6 border rounded-xl bg-white shadow-sm flex justify-between">
              <span className="text-gray-800 font-medium">{doc.name}</span>
              <span className="text-blue-600 font-semibold">{doc.views} views</span>
            </div>
          ))}
        </div>
      </section>

      {/* MESSAGING REPORT */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-10">
        <h2 className="text-2xl font-bold">Messaging Report</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="p-6 bg-gray-50 rounded-xl shadow-sm text-center">
            <p className="text-5xl font-bold text-blue-600">{report.messaging.buyerMessages}</p>
            <p className="text-gray-700 text-lg">Buyer Messages</p>
          </div>

          <div className="p-6 bg-gray-50 rounded-xl shadow-sm text-center">
            <p className="text-5xl font-bold text-blue-600">{report.messaging.sellerMessages}</p>
            <p className="text-gray-700 text-lg">Seller Messages</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="p-6 bg-white border rounded-xl shadow-sm">
            <p className="text-gray-700 text-lg">
              <strong>Buyer Avg Response Time:</strong> {report.messaging.avgResponseTimeBuyer}
            </p>
          </div>

          <div className="p-6 bg-white border rounded-xl shadow-sm">
            <p className="text-gray-700 text-lg">
              <strong>Seller Avg Response Time:</strong> {report.messaging.avgResponseTimeSeller}
            </p>
          </div>
        </div>
      </section>

      {/* ACTIVITY REPORT */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Recent Activity</h2>

        {report.activity.map((item, idx) => (
          <div key={idx} className="p-6 border rounded-xl bg-white shadow-sm space-y-2">
            <div className="flex justify-between">
              <span className="font-semibold">{item.type.toUpperCase()}</span>
              <span className="text-gray-500 text-sm">{item.time}</span>
            </div>
            <p className="text-gray-800">{item.text}</p>
          </div>
        ))}
      </section>

      {/* ENGAGEMENT SCORES */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="p-10 border rounded-xl bg-white shadow space-y-4">
          <h3 className="text-xl font-bold">Buyer Engagement Score</h3>
          <p className="text-5xl font-bold text-blue-600">{report.kpis.buyerEngagement}%</p>
        </div>

        <div className="p-10 border rounded-xl bg-white shadow space-y-4">
          <h3 className="text-xl font-bold">Seller Responsiveness Score</h3>
          <p className="text-5xl font-bold text-blue-600">{report.kpis.sellerResponsiveness}%</p>
        </div>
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
