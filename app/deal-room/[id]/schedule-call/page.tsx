"use client";

import { useState } from "react";

// ✅ Define the shape of your form
type ScheduleForm = {
  date: string;
  time: string;
  notes: string;
};

export default async function DealRoomScheduleCall({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [form, setForm] = useState<ScheduleForm>({
    date: "",
    time: "",
    notes: "",
  });

  // ✅ Explicitly typed update function
  function update<K extends keyof ScheduleForm>(field: K, value: ScheduleForm[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Schedule a Call</h1>
        <p className="text-gray-600">
          Set up a call with buyer or seller for deal room {id}.
        </p>
      </header>

      <section className="p-6 border rounded-xl bg-white shadow space-y-6">
        <div className="space-y-4">
          <label className="block">
            <span className="text-gray-700">Date</span>
            <input
              type="date"
              value={form.date}
              onChange={(e) => update("date", e.target.value)}
              className="mt-1 block w-full border rounded-md p-2"
            />
          </label>

          <label className="block">
            <span className="text-gray-700">Time</span>
            <input
              type="time"
              value={form.time}
              onChange={(e) => update("time", e.target.value)}
              className="mt-1 block w-full border rounded-md p-2"
            />
          </label>

          <label className="block">
            <span className="text-gray-700">Notes</span>
            <textarea
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
              className="mt-1 block w-full border rounded-md p-2"
            />
          </label>
        </div>

        <button
          className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
        >
          Confirm Call
        </button>
      </section>
    </main>
  );
}
