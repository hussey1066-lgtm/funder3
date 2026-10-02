


export default function DealRoomPredictiveAnalytics({ params }: any) {
  const { id } = params;

  // Demo-mode predictive analytics (replace with API later)
  const predictions = {
    successProbability: 78, // %
    closingTimeline: "14–21 days",
    buyerEngagementTrend: "Increasing",
    sellerResponsivenessTrend: "Stable",
    predictedDocuments: [
      "Monthly Revenue Breakdown",
      "Supplier Contracts",
      "Employee Contracts",
    ],
    riskTrajectory: "Moderate but improving",
    aiForecast:
      "Based on current engagement, messaging tone, document activity, and SLA performance, the deal is trending positively. Buyer interest is strong, seller responsiveness is adequate, and risk levels are manageable.",
    recommendations: [
      "Encourage seller to maintain response times to avoid SLA dips.",
      "Prepare financial breakdown documents proactively.",
      "Verify advisor identity to reduce compliance risk.",
      "Schedule a call within the next 48 hours to maintain momentum.",
    ],
  };

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Predictive Analytics</h1>
        <p className="text-gray-600 text-lg">
          Forecasts and predictions for this deal room.
        </p>
      </header>

      {/* SUCCESS PROBABILITY */}
      <section className="p-10 border rounded-xl bg-white shadow text-center space-y-4">
        <h2 className="text-2xl font-bold">Deal Success Probability</h2>
        <p className="text-6xl font-bold text-blue-600">
          {predictions.successProbability}%
        </p>
        <p className="text-gray-700">
          Probability based on engagement, responsiveness, risk, and activity.
        </p>
      </section>

      {/* CLOSING TIMELINE */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">Predicted Closing Timeline</h2>
        <p className="text-gray-800 text-lg">{predictions.closingTimeline}</p>
        <p className="text-gray-600">
          Estimated based on historical deal patterns and current activity.
        </p>
      </section>

      {/* TRENDS GRID */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="p-10 border rounded-xl bg-white shadow space-y-4">
          <h3 className="text-xl font-bold">Buyer Engagement Trend</h3>
          <p className="text-4xl font-bold text-blue-600">
            {predictions.buyerEngagementTrend}
          </p>
          <p className="text-gray-700">
            Based on document views, messages, and activity.
          </p>
        </div>

        <div className="p-10 border rounded-xl bg-white shadow space-y-4">
          <h3 className="text-xl font-bold">Seller Responsiveness Trend</h3>
          <p className="text-4xl font-bold text-blue-600">
            {predictions.sellerResponsivenessTrend}
          </p>
          <p className="text-gray-700">
            Based on SLA performance and message reply times.
          </p>
        </div>
      </section>

      {/* PREDICTED DOCUMENTS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Predicted Document Requests</h2>

        <div className="space-y-4">
          {predictions.predictedDocuments.map((doc, idx) => (
            <div
              key={idx}
              className="p-6 border rounded-xl bg-white shadow-sm text-gray-800"
            >
              {doc}
            </div>
          ))}
        </div>
      </section>

      {/* RISK TRAJECTORY */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">Risk Trajectory</h2>
        <p className="text-gray-800 text-lg">{predictions.riskTrajectory}</p>
        <p className="text-gray-600">
          Based on compliance alerts, activity anomalies, and user behavior.
        </p>
      </section>

      {/* AI FORECAST */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">AI Forecast</h2>
        <p className="text-gray-800 text-lg leading-relaxed">
          {predictions.aiForecast}
        </p>
      </section>

      {/* AI RECOMMENDATIONS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">AI Recommendations</h2>

        <div className="space-y-4">
          {predictions.recommendations.map((rec, idx) => (
            <div
              key={idx}
              className="p-6 border rounded-xl bg-white shadow-sm text-gray-800"
            >
              {rec}
            </div>
          ))}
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
