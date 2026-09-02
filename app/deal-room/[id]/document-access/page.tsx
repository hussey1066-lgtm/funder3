"use client";
"use client";



import { useState } from "react";

export default function DealRoomDocumentAccess({ params }) {
  const { id } = params;

  const initialDocs = [
    {
      id: "d1",
      name: "Business Overview.pdf",
      buyerCanView: true,
    },
    {
      id: "d2",
      name: "Financial Summary.xlsx",
      buyerCanView: false,
    },
    {
      id: "d3",
      name: "Lease Agreement.pdf",
      buyerCanView: false,
    },
    {
      id: "d4",
      name: "Employee List.pdf",
      buyerCanView: true,
    },
    {
      id: "d5",
      name: "Equipment Inventory.pdf",
      buyerCanView: true,
    },
  ];

  const [docs, setDocs] = useState(initialDocs);

  function toggle(docId) {
    const updated = docs.map((doc) =>
      doc.id === docId
        ? { ...doc, buyerCanView: !doc.buyerCanView }
        : doc
    );
    setDocs(updated);
  }

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">

      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Document Access Control</h1>
        <p className="text-gray-600 text-lg">
          Manage which documents the buyer can view (demo mode).
        </p>
      </header>

      {/* DOCUMENT LIST */}
      <section className="space-y-8">
        {docs.map((doc) => (
          <div
            key={doc.id}
            className="p-6 border rounded-xl bg-white shadow-sm flex justify-between items-center"
          >
            <div className="space-y-1">
              <h3 className="text-xl font-semibold">{doc.name}</h3>
              <p className="text-gray-500 text-sm">
                Demo mode — toggle access to simulate permissions
              </p>
            </div>

            <button
              onClick={() => toggle(doc.id)}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition ${
                doc.buyerCanView
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
            >
              {doc.buyerCanView ? "Buyer Can View" : "Buyer Cannot View"}
            </button>
          </div>
        ))}
      </section>

      {/* SAVE BUTTON */}
      <button
        onClick={() => alert("Demo mode: Document access saved!")}
        className="w-full px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-blue-700 transition"
      >
        Save Access Settings
      </button>

      {/* BACK */}
      <a
        href={`/deal-room/${id}`}
        className="block text-gray-600 underline text-sm text-center"
      >
        Back to Deal Room
      </a>
    </main>
  );
}
