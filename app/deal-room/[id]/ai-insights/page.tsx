"use client";

export default function DealRoomAIInsights({ params }: any) {
  const { id } = params;

  // Demo-mode AI insights (replace with API later)
  const insights = [
    {
      title: "Market Trend",
      detail: "AI predicts strong growth in renewable energy sector over the next 5 years.",
    },
    {
      title: "Risk Factor",
      detail: "High competition in fintech may reduce margins for new entrants.",
    },
    {
      title: "Opportunity",
      detail: "Expansion into Latin America shows promising investment potential.",
    },
  ];

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room AI Insights</h1>
        <p className="text-gray-600 text-lg">
          AI Copilot insights for deal room {id}.
        </p>
      </header>

      {/* INSIGHTS LIST */}
      <section className="space-y-6">
        {insights.map((insight, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex flex-col gap-2"
          >
            <h2 className="text-xl font-semibold">{insight.title}</h2>
            <p className="text-gray-800">{insight.detail}</p>
          </div>
        ))}
      </section>

      {/* BACK */}
      <a
        href={`/deal-room/${id}/dashboard`}
        className="block text-gray-600 underline text-sm text-center"
      >
        Back to Deal Room Dashboard
      </a>
    </main>
  );
}
