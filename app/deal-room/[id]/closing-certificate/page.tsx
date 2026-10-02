"use client";

import { useState } from "react";

export default function DealRoomClosingCertificate({ params }: any) {
  const { id } = params;

  const [form, setForm] = useState({
    signedBy: "",
    date: "",
    notes: "",
  });

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Closing Certificate</h1>
        <p className="text-gray-600 text-lg">
          Closing certificate for deal room {id}.
        </p>
      </header>

      {/* FORM */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4">
          <label className="flex flex-col">
            <span className="font-semibold">Signed By</span>
            <input
              type="text"
              value={form.signedBy}
              onChange={(e) => setForm({ ...form, signedBy: e.target.value })}
              className="border rounded px-3 py-2"
            />
          </label>

          <label className="flex flex-col">
            <span className="font-semibold">Date</span>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="border rounded px-3 py-2"
            />
          </label>

          <label className="flex flex-col">
            <span className="font-semibold">Notes</span>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="border rounded px-3 py-2"
            />
          </label>
        </div>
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
