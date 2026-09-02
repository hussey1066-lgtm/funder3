"use client";
"use client";



import { useState } from "react";

export default function DealRoomAutomationRecipes({ params }) {
  const { id } = params;

  const initialRecipes = [
    {
      id: "r1",
      name: "Notify Seller When Buyer Views Financials",
      category: "Engagement",
      trigger: "Document Viewed: Financial Summary.xlsx",
      action: "Send notification to Seller",
      enabled: true,
    },
    {
      id: "r2",
      name: "Lock Financials Until NDA Signed",
      category: "Compliance",
      trigger: "NDA Not Signed",
      action: "Lock financial documents for Buyer",
      enabled: true,
    },
    {
      id: "r3",
      name: "Remind Seller After 24h No Response",
      category: "SLA",
      trigger: "Message unanswered for 24h",
      action: "Send reminder notification to Seller",
      enabled: true,
    },
    {
      id: "r4",
      name: "Auto-Assign Checklist Task After Upload",
      category: "Documents",
      trigger: "Document Uploaded",
      action: "Assign checklist task to Buyer",
      enabled: false,
    },
    {
      id: "r5",
      name: "Flag Suspicious Permission Changes",
      category: "Compliance",
      trigger: "Permission Change",
      action: "Create compliance alert",
      enabled: true,
    },
    {
      id: "r6",
      name: "Notify Buyer When Call Scheduled",
      category: "Engagement",
      trigger: "Call Scheduled",
      action: "Send notification to Buyer",
      enabled: true,
    },
    {
      id: "r7",
      name: "Auto-Thank You After Seller Responds",
      category: "Messaging",
      trigger: "Seller Message Sent",
      action: "Send auto 'thank you' message to Seller",
      enabled: false,
    },
  ];

  const [recipes, setRecipes] = useState(initialRecipes);

  function toggleRecipe(id) {
    setRecipes((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  }

  const categories = ["Engagement", "Compliance", "SLA", "Documents", "Messaging"];

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Automation Recipes</h1>
        <p className="text-gray-600 text-lg">
          Prebuilt automation patterns for this deal room.
        </p>
      </header>

      {/* CATEGORY SECTIONS */}
      {categories.map((cat) => (
        <section key={cat} className="space-y-6">
          <h2 className="text-2xl font-bold">{cat} Recipes</h2>

          <div className="space-y-4">
            {recipes
              .filter((r) => r.category === cat)
              .map((r) => (
                <div
                  key={r.id}
                  className="p-6 border rounded-xl bg-white shadow-sm flex justify-between items-center"
                >
                  <div className="space-y-2">
                    <p className="text-xl font-semibold">{r.name}</p>
                    <p className="text-gray-700 text-sm">
                      <strong>Trigger:</strong> {r.trigger}
                    </p>
                    <p className="text-gray-700 text-sm">
                      <strong>Action:</strong> {r.action}
                    </p>
                  </div>

                  <button
                    onClick={() => toggleRecipe(r.id)}
                    className={`px-6 py-3 rounded-xl font-semibold shadow ${
                      r.enabled
                        ? "bg-green-600 text-white hover:bg-green-700"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    } transition`}
                  >
                    {r.enabled ? "Enabled" : "Enable"}
                  </button>
                </div>
              ))}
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
