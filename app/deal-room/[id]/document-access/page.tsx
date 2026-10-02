"use client";

import { useState } from "react";

export default function DealRoomDocumentAccess({ params }: any) {
  const { id } = params;

  // Demo document access list (replace with API later)
  const initialDocs = [
    { name: "NDA.pdf", access: "Investor Group A" },
    { name: "Financials.xlsx", access: "Investor Group B" },
    { name: "Contract Draft.docx", access: "Legal Team" },
  ];

  const [docs, setDocs] = useState(initialDocs);

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Document Access</h1>
        <p className="text-gray-600 text-lg">
          Document access settings for deal room {id}.
        </p>
      </header>

      {/* DOCUMENT ACCESS LIST */}
      <section className="space-y-6">
        {docs.map((doc, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex justify-between items-center"
          >
            <span className="text-lg font-semibold">{doc.name}</span>
            <span className="text-gray-600 text-sm">{doc.access}</span>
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
