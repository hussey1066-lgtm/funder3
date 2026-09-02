"use client";
"use client";



import { useState } from "react";

export default function DealRoomDecisionBoard({ params }) {
  const { id } = params;

  const initialDecisions = [
    {
      role: "Buyer",
      decision: "Approve",
      comment: "Offer alignment is acceptable. Ready to proceed.",
    },
    {
      role: "Seller",
      decision: "Needs Revision",
      comment: "Require clarity on warranties and transition support.",
    },
    {
      role: "Advisor",
      decision: "Approve",
      comment: "Risk levels manageable. Compliance checks passed.",
    },
  ];

  const [decisions, setDecisions] = useState(initialDecisions);

  const [newDecision, setNewDecision] = useState({
    role: "",
    decision: "",
    comment: "",
  });

  function submitDecision() {
    if (!newDecision.role || !newDecision.decision || !newDecision.comment) return;

    setDecisions((prev) => [...prev, newDecision]);
    setNewDecision({ role: "", decision: "", comment: "" });
  }

  function consensus() {
    const approveCount = decisions.filter((d) => d.decision === "Approve").length;
    const rejectCount = decisions.filter((d) => d.decision === "Reject").length;
    const revisionCount = decisions.filter((d) => d.decision === "Needs Revision").length;

    if (rejectCount > 0) return "Rejected";
    if (revisionCount > 0) return "Needs Revision";
    return "Approved";
  }

  const aiSummary = `
Based on current decisions, the deal is trending toward ${consensus()}. 
Buyer and Advisor show alignment, while Seller requires clarification on warranties and transition support. 
Addressing Seller concerns will likely move the board toward full approval.
`;

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Decision Board</h1>
        <p className="text-gray-600 text-lg">
          Final approval board for closing this deal room.
        </p>
      </header>

      {/* CONSENSUS */}
      <section className="p-10 border rounded-xl bg-white shadow text-center space-y-4">
        <h2 className="text-2xl font-bold">Consensus Status</h2>
        <p className="text-5xl font-bold text-blue-600">{consensus()}</p>
        <p className="text-gray-700">
          Based on all submitted decisions from Buyer, Seller, and Advisor.
        </p>
      </section>

      {/* DECISION LIST */}
      <section className="space-y-10">
        <h2 className="text-2xl font-bold">Submitted Decisions</h2>

        {decisions.map((d, idx) => (
          <div
            key={idx}
            className="p-8 border rounded-xl bg-white shadow space-y-3"
          >
            <div className="flex justify-between">
              <span className="font-semibold text-lg">{d.role}</span>
              <span
                className={`px-4 py-1 rounded-full text-sm ${
                  d.decision === "Approve"
                    ? "bg-green-600 text-white"
                    : d.decision === "Reject"
                    ? "bg-red-600 text-white"
                    : "bg-orange-600 text-white"
                }`}
              >
                {d.decision}
              </span>
            </div>

            <p className="text-gray-800">{d.comment}</p>
          </div>
        ))}
      </section>

      {/* NEW DECISION FORM */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-8">
        <h2 className="text-2xl font-bold">Submit New Decision</h2>

        <div className="space-y-4">
          <select
            value={newDecision.role}
            onChange={(e) =>
              setNewDecision({ ...newDecision, role: e.target.value })
            }
            className="w-full border rounded-xl p-3 text-lg"
          >
            <option value="">Select Role</option>
            <option value="Buyer">Buyer</option>
            <option value="Seller">Seller</option>
            <option value="Advisor">Advisor</option>
          </select>

          <select
            value={newDecision.decision}
            onChange={(e) =>
              setNewDecision({ ...newDecision, decision: e.target.value })
            }
            className="w-full border rounded-xl p-3 text-lg"
          >
            <option value="">Select Decision</option>
            <option value="Approve">Approve</option>
            <option value="Reject">Reject</option>
            <option value="Needs Revision">Needs Revision</option>
          </select>

          <textarea
            value={newDecision.comment}
            onChange={(e) =>
              setNewDecision({ ...newDecision, comment: e.target.value })
            }
            className="w-full border rounded-xl p-3 text-lg"
            placeholder="Add comment..."
            rows={4}
          />

          <button
            onClick={submitDecision}
            className="w-full px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl shadow hover:bg-blue-700 transition"
          >
            Submit Decision
          </button>
        </div>
      </section>

      {/* AI SUMMARY */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">AI Decision Summary</h2>
        <p className="text-gray-800 text-lg leading-relaxed">{aiSummary}</p>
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
