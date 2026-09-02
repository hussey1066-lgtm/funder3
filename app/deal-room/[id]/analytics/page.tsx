


export default function DealRoomAnalytics({ params }) {
  const { id } = params;

  // Demo-mode analytics (replace with API later)
  const analytics = {
    documentsViewed: 9,
    totalDocuments: 12,
    messagesSentBuyer: 32,
    messagesSentSeller: 16,
    activityEvents: 24,
    checklistCompleted: 7,
    checklistTotal: 12,
    buyerEngagementScore: 82, // %
    sellerResponsivenessScore: 74, // %
  };

  const docPercent = Math.round(
    (analytics.documentsViewed / analytics.totalDocuments) * 100
  );

  const checklistPercent = Math.round(
    (analytics.checklistCompleted / analytics.checklistTotal) * 100
  );

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Analytics</h1>
        <p className="text-gray-600 text-lg">
          Insights and performance metrics for this deal room.
        </p>
      </header>

      {/* DOCUMENT ANALYTICS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Document Engagement</h2>

        <p className="text-gray-700 text-lg">
          {analytics.documentsViewed} of {analytics.totalDocuments} documents
          viewed ({docPercent}%)
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-blue-600 h-4"
            style={{ width: `${docPercent}%` }}
          ></div>
        </div>
      </section>

      {/* MESSAGING ANALYTICS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Messaging Activity</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="p-6 bg-gray-50 rounded-xl shadow-sm text-center">
            <p className="text-5xl font-bold text-blue-600">
              {analytics.messagesSentBuyer}
            </p>
            <p className="text-gray-700 text-lg">Buyer Messages</p>
          </div>

          <div className="p-6 bg-gray-50 rounded-xl shadow-sm text-center">
            <p className="text-5xl font-bold text-blue-600">
              {analytics.messagesSentSeller}
            </p>
            <p className="text-gray-700 text-lg">Seller Messages</p>
          </div>
        </div>
      </section>

      {/* ACTIVITY ANALYTICS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Activity Overview</h2>

        <div className="p-6 bg-gray-50 rounded-xl shadow-sm text-center">
          <p className="text-5xl font-bold text-blue-600">
            {analytics.activityEvents}
          </p>
          <p className="text-gray-700 text-lg">Total Activity Events</p>
        </div>
      </section>

      {/* CHECKLIST ANALYTICS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Checklist Progress</h2>

        <p className="text-gray-700 text-lg">
          {analytics.checklistCompleted} of {analytics.checklistTotal} tasks
          completed ({checklistPercent}%)
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-green-600 h-4"
            style={{ width: `${checklistPercent}%` }}
          ></div>
        </div>
      </section>

      {/* SCORES */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="p-10 border rounded-xl bg-white shadow space-y-4">
          <h3 className="text-xl font-bold">Buyer Engagement Score</h3>
          <p className="text-5xl font-bold text-blue-600">
            {analytics.buyerEngagementScore}%
          </p>
          <p className="text-gray-700">
            Measures how actively the buyer interacts with the deal room.
          </p>
        </div>

        <div className="p-10 border rounded-xl bg-white shadow space-y-4">
          <h3 className="text-xl font-bold">Seller Responsiveness Score</h3>
          <p className="text-5xl font-bold text-blue-600">
            {analytics.sellerResponsivenessScore}%
          </p>
          <p className="text-gray-700">
            Measures how quickly and consistently the seller responds.
          </p>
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
