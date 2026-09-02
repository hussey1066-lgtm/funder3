"use client";
"use client";



import { useState } from "react";

export default function DealRoomClosingChecklist({ params }) {
  const { id } = params;

  const initialSections = [
    {
      id: "legal",
      title: "Legal Documents",
      items: [
        "Purchase Agreement Signed",
        "Non‑Compete Agreement Signed",
        "Transition Support Agreement Signed",
        "Identity Verification Completed",
      ],
    },
    {
      id: "financial",
      title: "Financial Requirements",
      items: [
        "Final Financial Summary Reviewed",
        "Bank Details Verified",
        "Funds Transfer Scheduled",
        "Escrow Instructions Confirmed",
      ],
    },
    {
      id: "compliance",
      title: "Compliance Checks",
      items: [
        "NDA Verified",
        "Permission Logs Reviewed",
        "Sensitive Documents Tagged",
        "Advisor Verification Completed",
      ],
    },
    {
      id: "operational",
      title: "Operational Items",
      items: [
        "Employee List Confirmed",
        "Supplier Contracts Reviewed",
        "Transition Plan Approved",
        "Key Access Credentials Prepared",
      ],
    },
    {
      id: "finalization",
      title: "Final Closing Steps",
      items: [
        "Funds Transfer Completed",
        "Closing Certificate Issued",
        "Deal Room Archived",
        "Post‑Closing Support Enabled",
      ],
    },
  ];

  const [completed, setCompleted] = useState({});

  function toggleItem(sectionId, item) {
    setCompleted((prev) => ({
      ...prev,
      [`${sectionId}-${item}`]: !prev[`${sectionId}-${item}`],
    }));
  }

  const totalItems = initialSections.reduce(
    (sum, sec) => sum + sec.items.length,
    0
  );
  const completedItems = Object.values(completed).filter(Boolean).length;
  const percent = Math.round((completedItems / totalItems) * 100);

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Closing Checklist</h1>
        <p className="text-gray-600 text-lg">
          Final checklist required before closing this deal room.
        </p>
      </header>

      {/* PROGRESS BAR */}
      <section className="space-y-4">
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-green-600 h-4 transition-all"
            style={{ width: `${percent}%` }}
          ></div>
        </div>
        <p className="text-gray-700 text-center font-medium">
          {percent}% Complete ({completedItems}/{totalItems})
        </p>
      </section>

      {/* CHECKLIST SECTIONS */}
      {initialSections.map((section) => (
        <section
          key={section.id}
          className="p-10 border rounded-xl bg-white shadow space-y-6"
        >
          <h2 className="text-2xl font-bold">{section.title}</h2>

          <div className="space-y-4">
            {section.items.map((item, idx) => {
              const key = `${section.id}-${item}`;
              const isDone = completed[key];

              return (
                <div
                  key={idx}
                  className="flex justify-between items-center p-4 bg-gray-50 border rounded-xl shadow-sm"
                >
                  <span className="text-gray-800">{item}</span>

                  <button
                    onClick={() => toggleItem(section.id, item)}
                    className={`px-6 py-2 rounded-xl font-semibold shadow ${
                      isDone
                        ? "bg-green-600 text-white hover:bg-green-700"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    } transition`}
                  >
                    {isDone ? "Completed" : "Mark Complete"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}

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
