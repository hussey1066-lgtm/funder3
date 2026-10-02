"use client";



import { useState } from "react";

export default function DealRoomPostClosing({ params }: any) {
  const { id } = params;

  const summary = {
    business: "Café Madrid",
    buyer: "John Carter",
    seller: "Maria López",
    closingDate: "2026-07-28",
    amount: "250000",
    reference: "CLX-98342",
  };

  const transitionTasks = [
    "Transfer operational credentials",
    "Schedule onboarding call",
    "Provide supplier contact list",
    "Share employee onboarding documents",
    "Finalize transition support timeline",
  ];

  const handoverDocs = [
    "Employee Handbook.pdf",
    "Supplier Contacts.xlsx",
    "Operational Procedures.pdf",
    "POS System Credentials.txt",
  ];

  const analytics = {
    sentimentTrend: "Positive",
    transitionProgress: 62,
    supportTickets: 1,
    riskLevel: "Low",
  };

const [completed, setCompleted] = useState<Record<string, boolean>>({});

function toggleTask(task: string) {
    setCompleted((prev) => ({
      ...prev,
      [task]: !prev[task],
    }));
  }

  const aiAdvice = `
Transition is progressing smoothly. Buyer sentiment remains positive, and seller responsiveness is strong. 
Recommend prioritizing credential transfer and onboarding call to accelerate operational stability.
`;

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Post‑Closing Dashboard</h1>
        <p className="text-gray-600 text-lg">
          Operational hub for transition and post‑closing support.
        </p>
      </header>

      {/* SUMMARY */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Closing Summary</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-800">
          <p><strong>Business:</strong> {summary.business}</p>
          <p><strong>Buyer:</strong> {summary.buyer}</p>
          <p><strong>Seller:</strong> {summary.seller}</p>
          <p><strong>Closing Date:</strong> {summary.closingDate}</p>
          <p>
            <strong>Amount:</strong> £{Number(summary.amount).toLocaleString()}
          </p>
          <p><strong>Reference:</strong> {summary.reference}</p>
        </div>
      </section>

      {/* TRANSITION TASKS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Transition Tasks</h2>

        <div className="space-y-4">
          {transitionTasks.map((task, idx) => {
            const done = completed[task];
            return (
              <div
                key={idx}
                className="flex justify-between items-center p-4 bg-gray-50 border rounded-xl shadow-sm"
              >
                <span className="text-gray-800">{task}</span>

                <button
                  onClick={() => toggleTask(task)}
                  className={`px-6 py-2 rounded-xl font-semibold shadow ${
                    done
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  } transition`}
                >
                  {done ? "Completed" : "Mark Complete"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* HANDOVER DOCUMENTS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Handover Documents</h2>

        <div className="space-y-3">
          {handoverDocs.map((doc, idx) => (
            <div
              key={idx}
              className="p-4 bg-gray-50 border rounded-xl shadow-sm text-gray-800"
            >
              {doc}
            </div>
          ))}
        </div>
      </section>

      {/* ANALYTICS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Post‑Closing Analytics</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="p-6 bg-gray-50 border rounded-xl shadow-sm">
            <p className="text-5xl font-bold text-blue-600">
              {analytics.transitionProgress}%
            </p>
            <p className="text-gray-700">Transition Progress</p>
          </div>

          <div className="p-6 bg-gray-50 border rounded-xl shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              {analytics.supportTickets}
            </p>
            <p className="text-gray-700">Support Tickets</p>
          </div>

          <div className="p-6 bg-gray-50 border rounded-xl shadow-sm">
            <p className="text-xl font-bold text-blue-600">
              {analytics.sentimentTrend}
            </p>
            <p className="text-gray-700">Sentiment Trend</p>
          </div>

          <div className="p-6 bg-gray-50 border rounded-xl shadow-sm">
            <p className="text-xl font-bold text-blue-600">
              {analytics.riskLevel}
            </p>
            <p className="text-gray-700">Risk Level</p>
          </div>
        </div>
      </section>

      {/* AI ADVICE */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">AI Transition Assistant</h2>
        <p className="text-gray-800 text-lg leading-relaxed">{aiAdvice}</p>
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
