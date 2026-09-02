"use client";
"use client";



import { useState } from "react";

export default function DealRoomChecklist({ params }) {
  const { id } = params;

  const initialTasks = [
    {
      section: "Initial Review",
      items: [
        { id: "t1", label: "Review business overview", done: false },
        { id: "t2", label: "Check financial summary", done: true },
        { id: "t3", label: "Read seller introduction", done: true },
      ],
    },
    {
      section: "Documents",
      items: [
        { id: "t4", label: "Lease agreement", done: false },
        { id: "t5", label: "Employee list", done: false },
        { id: "t6", label: "Equipment inventory", done: true },
      ],
    },
    {
      section: "Next Steps",
      items: [
        { id: "t7", label: "Schedule call with seller", done: false },
        { id: "t8", label: "Prepare buyer questions", done: true },
        { id: "t9", label: "Review monthly revenue", done: false },
      ],
    },
  ];

  const [tasks, setTasks] = useState(initialTasks);

  function toggleTask(sectionIndex, itemIndex) {
    const updated = [...tasks];
    updated[sectionIndex].items[itemIndex].done =
      !updated[sectionIndex].items[itemIndex].done;
    setTasks(updated);
  }

  const total = tasks.reduce(
    (acc, sec) => acc + sec.items.length,
    0
  );
  const completed = tasks.reduce(
    (acc, sec) => acc + sec.items.filter((i) => i.done).length,
    0
  );
  const percent = Math.round((completed / total) * 100);

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">

      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Checklist</h1>
        <p className="text-gray-600 text-lg">
          Checklist & tasks for this deal room (demo mode).
        </p>
      </header>

      {/* PROGRESS BAR */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Progress</h2>

        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-blue-600 h-4"
            style={{ width: `${percent}%` }}
          ></div>
        </div>

        <p className="text-gray-700 font-medium">
          {completed} of {total} tasks completed ({percent}%)
        </p>
      </section>

      {/* CHECKLIST SECTIONS */}
      <section className="space-y-10">
        {tasks.map((section, sIdx) => (
          <div key={section.section} className="space-y-4">
            <h3 className="text-2xl font-bold">{section.section}</h3>

            <div className="space-y-3">
              {section.items.map((item, iIdx) => (
                <label
                  key={item.id}
                  className="flex items-center gap-3 p-4 border rounded-xl bg-white shadow-sm cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleTask(sIdx, iIdx)}
                    className="w-5 h-5"
                  />
                  <span
                    className={`text-lg ${
                      item.done ? "line-through text-gray-500" : "text-gray-800"
                    }`}
                  >
                    {item.label}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </section>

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
