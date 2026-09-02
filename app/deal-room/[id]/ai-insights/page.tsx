


export default function DealRoomAIInsights({ params }) {
  const { id } = params;

  // Demo-mode AI insights (replace with API later)
  const ai = {
    summary:
      "The deal room shows strong buyer engagement, moderate seller responsiveness, and a few compliance risks related to document access and missing tags. Messaging activity indicates healthy communication, though some requests involve sensitive data.",
    documentInsights: [
      "Financial Summary.xlsx is the most referenced document, indicating buyer focus on financial viability.",
      "Employee List.pdf triggered compliance alerts due to missing tags.",
      "Lease Agreement.pdf has consistent engagement from both parties.",
    ],
    messagingInsights: [
      "Buyer messages frequently request financial and operational details.",
      "Seller responses are generally timely but occasionally exceed SLA thresholds.",
      "Tone analysis suggests cooperative communication with occasional urgency.",
    ],
    riskInsights: [
      "High-risk event detected: Buyer attempted to access restricted document.",
      "Medium-risk pattern: Advisor accessing multiple documents without verification.",
      "Low-risk pattern: Rapid document viewing by buyer.",
    ],
    recommendations: [
      "Verify Advisor identity to reduce compliance risk.",
      "Add compliance tags to Employee List.pdf.",
      "Encourage seller to improve response time to meet SLA targets.",
      "Enable automation to notify seller when buyer requests sensitive data.",
    ],
    anomalies: [
      "Unusual spike: Buyer viewed 9 documents in under 3 minutes.",
      "Seller changed permissions twice within a short window.",
      "Checklist tasks completed unusually fast compared to historical averages.",
    ],
  };

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">AI Insights</h1>
        <p className="text-gray-600 text-lg">
          Intelligent analysis and recommendations for this deal room.
        </p>
      </header>

      {/* AI SUMMARY */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">AI Summary</h2>
        <p className="text-gray-800 text-lg leading-relaxed">{ai.summary}</p>
      </section>

      {/* DOCUMENT INSIGHTS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Document Insights</h2>

        <div className="space-y-4">
          {ai.documentInsights.map((insight, idx) => (
            <div
              key={idx}
              className="p-6 border rounded-xl bg-white shadow-sm text-gray-800"
            >
              {insight}
            </div>
          ))}
        </div>
      </section>

      {/* MESSAGING INSIGHTS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Messaging Insights</h2>

        <div className="space-y-4">
          {ai.messagingInsights.map((insight, idx) => (
            <div
              key={idx}
              className="p-6 border rounded-xl bg-white shadow-sm text-gray-800"
            >
              {insight}
            </div>
          ))}
        </div>
      </section>

      {/* RISK INSIGHTS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Risk Insights</h2>

        <div className="space-y-4">
          {ai.riskInsights.map((insight, idx) => (
            <div
              key={idx}
              className="p-6 border rounded-xl bg-white shadow-sm text-gray-800"
            >
              {insight}
            </div>
          ))}
        </div>
      </section>

      {/* AI RECOMMENDATIONS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">AI Recommendations</h2>

        <div className="space-y-4">
          {ai.recommendations.map((rec, idx) => (
            <div
              key={idx}
              className="p-6 border rounded-xl bg-white shadow-sm text-gray-800"
            >
              {rec}
            </div>
          ))}
        </div>
      </section>

      {/* ANOMALY DETECTION */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Anomaly Detection</h2>

        <div className="space-y-4">
          {ai.anomalies.map((anom, idx) => (
            <div
              key={idx}
              className="p-6 border rounded-xl bg-white shadow-sm text-gray-800"
            >
              {anom}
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
