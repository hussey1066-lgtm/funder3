


export default function DealRoomRiskAssessment({ params }) {
  const { id } = params;

  // Demo-mode risk data (replace with API later)
  const risk = {
    score: 72, // overall risk score (lower = safer)
    documentRisk: [
      { name: "Financial Summary.xlsx", risk: "low" },
      { name: "Lease Agreement.pdf", risk: "low" },
      { name: "Employee List.pdf", risk: "high" },
    ],
    activityRisk: [
      {
        text: "Buyer attempted to access restricted document",
        level: "high",
        time: "2026-07-23 17:05",
      },
      {
        text: "Seller changed buyer permissions",
        level: "medium",
        time: "2026-07-23 17:10",
      },
    ],
    complianceRisk: [
      {
        text: "Employee List missing compliance tag",
        level: "medium",
      },
      {
        text: "Buyer verification completed late",
        level: "low",
      },
    ],
    messagingRisk: [
      {
        text: "Buyer requested sensitive employee data",
        level: "medium",
      },
    ],
    userBehaviorRisk: [
      {
        user: "Buyer",
        text: "Viewed 9 documents in under 3 minutes",
        level: "medium",
      },
      {
        user: "Advisor",
        text: "Not verified, accessing multiple documents",
        level: "high",
      },
    ],
  };

  function riskColor(level) {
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
        <h1 className="text-4xl font-bold">Risk Assessment</h1>
        <p className="text-gray-600 text-lg">
          Comprehensive risk analysis for this deal room.
        </p>
      </header>

      {/* OVERALL RISK SCORE */}
      <section className="p-10 border rounded-xl bg-white shadow text-center space-y-4">
        <h2 className="text-2xl font-bold">Overall Risk Score</h2>
        <p className="text-6xl font-bold text-blue-600">{risk.score}</p>
        <p className="text-gray-700">
          Lower scores indicate lower risk. Score is based on documents,
          activity, compliance, messaging, and user behavior.
        </p>
      </section>

      {/* DOCUMENT RISK */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Document Risk</h2>

        <div className="space-y-4">
          {risk.documentRisk.map((doc, idx) => (
            <div
              key={idx}
              className="p-6 border rounded-xl bg-white shadow-sm flex justify-between"
            >
              <span className="text-gray-800 font-medium">{doc.name}</span>
              <span className={`px-3 py-1 rounded-full ${riskColor(doc.risk)}`}>
                {doc.risk.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ACTIVITY RISK */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Activity Risk</h2>

        {risk.activityRisk.map((item, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm space-y-2"
          >
            <div className="flex justify-between">
              <span className="font-semibold">{item.text}</span>
              <span className="text-gray-500 text-sm">{item.time}</span>
            </div>

            <span className={`px-3 py-1 rounded-full ${riskColor(item.level)}`}>
              {item.level.toUpperCase()}
            </span>
          </div>
        ))}
      </section>

      {/* COMPLIANCE RISK */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Compliance Risk</h2>

        {risk.complianceRisk.map((item, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex justify-between"
          >
            <span className="text-gray-800">{item.text}</span>
            <span className={`px-3 py-1 rounded-full ${riskColor(item.level)}`}>
              {item.level.toUpperCase()}
            </span>
          </div>
        ))}
      </section>

      {/* MESSAGING RISK */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Messaging Risk</h2>

        {risk.messagingRisk.map((item, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex justify-between"
          >
            <span className="text-gray-800">{item.text}</span>
            <span className={`px-3 py-1 rounded-full ${riskColor(item.level)}`}>
              {item.level.toUpperCase()}
            </span>
          </div>
        ))}
      </section>

      {/* USER BEHAVIOR RISK */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">User Behavior Risk</h2>

        {risk.userBehaviorRisk.map((item, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex justify-between"
          >
            <span className="text-gray-800">
              <strong>{item.user}:</strong> {item.text}
            </span>
            <span className={`px-3 py-1 rounded-full ${riskColor(item.level)}`}>
              {item.level.toUpperCase()}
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
