"use client";
"use client";



import { useState } from "react";

export default function DealRoomContinuityDashboard({ params }) {
  const { id } = params;

  const continuity = {
    stabilityScore: 86,
    riskLevel: "Low",
    sentiment: "Positive",
    operationalStatus: "Stable",
    last30Days: {
      revenue: "£42,500",
      customerRetention: "91%",
      supplierReliability: "97%",
      employeeTurnover: "2%",
    },
  };

  const continuityTasks = [
    "Verify supplier performance for first 30 days",
    "Review employee onboarding outcomes",
    "Check customer retention metrics",
    "Confirm operational credential stability",
    "Validate payroll and HR system continuity",
  ];

  const alerts = [
    {
      title: "Supplier Delay",
      detail: "Coffee Beans Co. reported a 24‑hour delivery delay.",
      severity: "Medium",
    },
    {
      title: "POS Sync Warning",
      detail: "POS system experienced a brief sync interruption.",
      severity: "Low",
    },
  ];

  const [completed, setCompleted] = useState({});

  function toggle(task) {
    setCompleted((prev) => ({ ...prev, [task]: !prev[task] }));
  }

  const aiAdvice = `
Continuity indicators show strong stability. Supplier reliability remains high, 
employee onboarding is successful, and customer retention is above expected levels. 
Monitor minor supplier delays and POS sync warnings, but overall continuity risk is low.
`;

  function severityBadge(level) {
    switch (level) {
      case "High":
        return "bg-red-600 text-white";
      case "Medium":
        return "bg-orange-600 text-white";
      case "Low":
        return "bg-green-600 text-white";
      default:
        return "bg-gray-600 text-white";
    }
  }

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Continuity Dashboard</h1>
        <p className="text-gray-600 text-lg">
          Long‑term stability and operational continuity after closing.
        </p>
      </header>

      {/* CONTINUITY METRICS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-10">
        <h2 className="text-2xl font-bold">Continuity Overview</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="p-6 bg-gray-50 border rounded-xl shadow-sm">
            <p className="text-5xl font-bold text-blue-600">
              {continuity.stabilityScore}%
            </p>
            <p className="text-gray-700">Stability Score</p>
          </div>

          <div className="p-6 bg-gray-50 border rounded-xl shadow-sm">
            <p className="text-xl font-bold text-blue-600">
              {continuity.riskLevel}
            </p>
            <p className="text-gray-700">Risk Level</p>
          </div>

          <div className="p-6 bg-gray-50 border rounded-xl shadow-sm">
            <p className="text-xl font-bold text-blue-600">
              {continuity.sentiment}
            </p>
            <p className="text-gray-700">Sentiment</p>
          </div>

          <div className="p-6 bg-gray-50 border rounded-xl shadow-sm">
            <p className="text-xl font-bold text-blue-600">
              {continuity.operationalStatus}
            </p>
            <p className="text-gray-700">Operational Status</p>
          </div>
        </div>
      </section>

      {/* LAST 30 DAYS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Last 30 Days Performance</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="p-6 bg-gray-50 border rounded-xl shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              {continuity.last30Days.revenue}
            </p>
            <p className="text-gray-700">Revenue</p>
          </div>

          <div className="p-6 bg-gray-50 border rounded-xl shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              {continuity.last30Days.customerRetention}
            </p>
            <p className="text-gray-700">Customer Retention</p>
          </div>

          <div className="p-6 bg-gray-50 border rounded-xl shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              {continuity.last30Days.supplierReliability}
            </p>
            <p className="text-gray-700">Supplier Reliability</p>
          </div>

          <div className="p-6 bg-gray-50 border rounded-xl shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              {continuity.last30Days.employeeTurnover}
            </p>
            <p className="text-gray-700">Employee Turnover</p>
          </div>
        </div>
      </section>

      {/* CONTINUITY TASKS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Continuity Tasks</h2>

        <div className="space-y-4">
          {continuityTasks.map((task, idx) => {
            const done = completed[task];
            return (
              <div
                key={idx}
                className="flex justify-between items-center p-4 bg-gray-50 border rounded-xl shadow-sm"
              >
                <span className="text-gray-800">{task}</span>

                <button
                  onClick={() => toggle(task)}
                  className={`px-6 py-2 rounded-xl font-semibold shadow ${
                    done
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {done ? "Completed" : "Mark Complete"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ALERTS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Continuity Alerts</h2>

        <div className="space-y-4">
          {alerts.map((alert, idx) => (
            <div
              key={idx}
              className="p-6 bg-gray-50 border rounded-xl shadow-sm space-y-2"
            >
              <div className="flex justify-between">
                <span className="font-semibold text-gray-800">
                  {alert.title}
                </span>
                <span
                  className={`px-4 py-1 rounded-full text-sm ${severityBadge(
                    alert.severity
                  )}`}
                >
                  {alert.severity}
                </span>
              </div>
              <p className="text-gray-700">{alert.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI CONTINUITY ASSISTANT */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">AI Continuity Assistant</h2>
        <p className="text-gray-800 text-lg leading-relaxed">{aiAdvice}</p>
      </section>

      {/* BACK */}
      <a
        href={`/deal-room/${id}/post-closing`}
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Post‑Closing Dashboard
      </a>
    </main>
  );
}
