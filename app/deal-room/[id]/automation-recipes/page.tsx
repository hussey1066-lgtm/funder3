"use client";

import { useState } from "react";

export default function DealRoomAutomationRecipes({ params }: any) {
  const { id } = params;

  // Demo automation recipes (replace with API later)
  const initialRecipes = [
    { name: "Auto‑send NDA", description: "Automatically send NDA to new investors joining the deal room." },
    { name: "Reminder Emails", description: "Send reminders to investors who haven’t responded in 7 days." },
    { name: "Document Sync", description: "Sync uploaded contracts to cloud storage automatically." },
  ];

  const [recipes, setRecipes] = useState(initialRecipes);

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Automation Recipes</h1>
        <p className="text-gray-600 text-lg">
          Manage automation recipes for deal room {id}.
        </p>
      </header>

      {/* RECIPES LIST */}
      <section className="space-y-6">
        {recipes.map((r, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex flex-col gap-2"
          >
            <h2 className="text-xl font-semibold">{r.name}</h2>
            <p className="text-gray-800">{r.description}</p>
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
