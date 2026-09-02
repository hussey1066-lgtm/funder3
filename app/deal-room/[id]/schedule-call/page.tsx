"use client";
"use client";



import { useState } from "react";

export default function DealRoomScheduleCall({ params }) {
  const { id } = params;

  const [form, setForm] = useState({
    provider: "Zoom",
    date: "",
    time: "",
    notes: "",
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function schedule() {
    alert(
      `Demo mode:\n\nCall scheduled!\n\nProvider: ${form.provider}\nDate: ${form.date}\nTime: ${form.time}\nNotes: ${form.notes}`
    );
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-12">

      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Schedule Call</h1>
        <p className="text-gray-600 text-lg">
          Schedule a call for this deal room (demo mode).
        </p>
      </header>

      {/* FORM */}
      <form className="space-y-8">

        {/* Provider */}
        <div className="space-y-2">
          <label className="font-semibold">Call Provider</label>
          <select
            value={form.provider}
            onChange={(e) => update("provider", e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option value="Zoom">Zoom</option>
            <option value="Teams">Microsoft Teams</option>
          </select>
        </div>

        {/* Date */}
        <div className="space-y-2">
          <label className="font-semibold">Date *</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => update("date", e.target.value)}
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Time */}
        <div className="space-y-2">
          <label className="font-semibold">Time *</label>
          <input
            type="time"
            value={form.time}
            onChange={(e) => update("time", e.target.value)}
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="font-semibold">Notes (optional)</label>
          <textarea
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            className="w-full border rounded-lg p-3 h-32"
            placeholder="Add any context for the call..."
          />
        </div>

        {/* Submit */}
        <button
          type="button"
          onClick={schedule}
          className="w-full px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-blue-700 transition"
        >
          Schedule Call
        </button>

        {/* Back */}
        <a
          href={`/deal-room/${id}`}
          className="block text-gray-600 underline text-sm text-center"
        >
          Back to Deal Room
        </a>
      </form>
    </main>
  );
}
