


export default function DealRoomSentiment({ params }: any) {
  const { id } = params;

  // Demo-mode sentiment data (replace with API later)
  const sentiment = {
    overallScore: 78, // out of 100
    trend: "Improving",
    buyerSentiment: "Positive",
    sellerSentiment: "Neutral",
    themesPositive: [
      "Cooperative tone around financial discussions",
      "Buyer expresses excitement about future potential",
      "Seller open to sharing detailed information",
    ],
    themesNegative: [
      "Some tension around timelines and deadlines",
      "Occasional frustration about missing documents",
    ],
    messages: [
      {
        from: "Buyer",
        text: "We really like the business and see strong potential.",
        time: "2026-07-21 11:22",
        sentiment: "positive",
      },
      {
        from: "Seller",
        text: "We are working on gathering the remaining financial documents.",
        time: "2026-07-21 11:30",
        sentiment: "neutral",
      },
      {
        from: "Buyer",
        text: "Can we please get the employee list by tomorrow? This is delaying our analysis.",
        time: "2026-07-22 09:15",
        sentiment: "negative",
      },
      {
        from: "Seller",
        text: "Understood, we will prioritize that and share it as soon as possible.",
        time: "2026-07-22 09:30",
        sentiment: "positive",
      },
    ],
  };

  function sentimentColor(level: string) {
    switch (level) {
      case "positive":
        return "bg-green-600 text-white";
      case "neutral":
        return "bg-gray-500 text-white";
      case "negative":
        return "bg-red-600 text-white";
      default:
        return "bg-gray-600 text-white";
    }
  }

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Sentiment Intelligence</h1>
        <p className="text-gray-600 text-lg">
          Emotional tone and relationship health for this deal room.
        </p>
      </header>

      {/* OVERALL SENTIMENT */}
      <section className="p-10 border rounded-xl bg-white shadow text-center space-y-4">
        <h2 className="text-2xl font-bold">Overall Sentiment Score</h2>
        <p className="text-6xl font-bold text-blue-600">
          {sentiment.overallScore}
        </p>
        <p className="text-gray-700">
          Higher scores indicate more positive, cooperative communication.
        </p>
        <p className="text-gray-600 text-sm">
          Trend: <span className="font-semibold">{sentiment.trend}</span>
        </p>
      </section>

      {/* BUYER VS SELLER SENTIMENT */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="p-10 border rounded-xl bg-white shadow space-y-4 text-center">
          <h3 className="text-xl font-bold">Buyer Sentiment</h3>
          <p className="text-4xl font-bold text-blue-600">
            {sentiment.buyerSentiment}
          </p>
          <p className="text-gray-700">
            Based on buyer messages, tone, and word choice.
          </p>
        </div>

        <div className="p-10 border rounded-xl bg-white shadow space-y-4 text-center">
          <h3 className="text-xl font-bold">Seller Sentiment</h3>
          <p className="text-4xl font-bold text-blue-600">
            {sentiment.sellerSentiment}
          </p>
          <p className="text-gray-700">
            Based on seller responses, tone, and word choice.
          </p>
        </div>
      </section>

      {/* POSITIVE THEMES */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Positive Themes</h2>

        <div className="space-y-4">
          {sentiment.themesPositive.map((theme, idx) => (
            <div
              key={idx}
              className="p-6 border rounded-xl bg-white shadow-sm text-gray-800"
            >
              {theme}
            </div>
          ))}
        </div>
      </section>

      {/* NEGATIVE THEMES */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Negative Themes</h2>

        <div className="space-y-4">
          {sentiment.themesNegative.map((theme, idx) => (
            <div
              key={idx}
              className="p-6 border rounded-xl bg-white shadow-sm text-gray-800"
            >
              {theme}
            </div>
          ))}
        </div>
      </section>

      {/* MESSAGE-LEVEL SENTIMENT */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Message Sentiment</h2>

        {sentiment.messages.map((msg, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm space-y-2"
          >
            <div className="flex justify-between">
              <span className="font-semibold">{msg.from}</span>
              <span className="text-gray-500 text-sm">{msg.time}</span>
            </div>

            <p className="text-gray-800">{msg.text}</p>

            <span
              className={`inline-block mt-2 px-3 py-1 rounded-full text-sm ${sentimentColor(
                msg.sentiment
              )}`}
            >
              {msg.sentiment.toUpperCase()}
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
