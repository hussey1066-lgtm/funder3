"use client";

import { useState } from "react";

export default async function DealRoomOperationalHandover({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const assets = [
    "POS System Credentials",
    "Supplier Contract Folder",
    "Employee Onboarding Pack",
    "Operational Procedures Manual",
    "Inventory Management Login",
    "Payroll System Access",
  ];

  const suppliers = [
    { name: "Coffee Beans Co.", contact: "suppliers@cbc.com", status: "Pending" },
    { name: "Madrid Bakery", contact: "orders@madridbakery.com", status: "Completed" },
    { name: "CleanPro Services", contact: "support@cleanpro.com", status: "Pending" },
  ];

  const onboarding = [
    "Employee welcome message sent",
    "Onboarding call scheduled",
    "Payroll accounts transferred",
    "Shift schedule handed over",
  ];

  const [assetStatus, setAssetStatus] = useState<Record<string, boolean>>({});
  const [supplierStatus, setSupplierStatus] = useState<Record<string, boolean>>({});
  const [onboardingStatus, setOnboardingStatus] = useState<Record<string, boolean>>({});

  // ✅ Properly closed toggle function
  function toggle(
    setter: React.Dispatch<React.SetStateAction<Record<string, boolean>>>,
    key: string
  ) {
    setter((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const aiAdvice = `
Operational handover is progressing well. Prioritize supplier onboarding and
credential transfer to ensure business continuity. Employee onboarding is the
next critical milestone to stabilize operations in the first 30 days.
`;

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Operational Handover</h1>
        <p className="text-gray-600 text-lg">
          Manage operational transition from seller to buyer.
        </p>
      </header>

      {/* OPERATIONAL ASSETS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Operational Assets</h2>
        <div className="space-y-4">
          {assets.map((asset, idx) => {
            const done = assetStatus[asset];
            return (
              <div
                key={idx}
                className="flex justify-between items-center p-4 bg-gray-50 border rounded-xl shadow-sm"
              >
                <span className="text-gray-800">{asset}</span>
                <button
                  onClick={() => toggle(setAssetStatus, asset)}
                  className={`px-6 py-2 rounded-xl font-semibold shadow ${
                    done
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {done ? "Transferred" : "Mark Transferred"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* SUPPLIER HANDOVER */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Supplier Handover</h2>
        <div className="space-y-4">
          {suppliers.map((sup, idx) => {
            const key = sup.name;
            const done = supplierStatus[key] || sup.status === "Completed";
            return (
              <div
                key={idx}
                className="p-6 bg-gray-50 border rounded-xl shadow-sm space-y-2"
              >
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-800">{sup.name}</span>
                  <span
                    className={`px-4 py-1 rounded-full text-sm ${
                      done ? "bg-green-600 text-white" : "bg-orange-600 text-white"
                    }`}
                  >
                    {done ? "Completed" : "Pending"}
                  </span>
                </div>
                <button
                  onClick={() => toggle(setSupplierStatus, key)}
                  className={`px-6 py-2 rounded-xl font-semibold shadow ${
                    done
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {done ? "Completed" : "Mark Complete"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* EMPLOYEE ONBOARDING */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Employee Onboarding</h2>
        <div className="space-y-4">
          {onboarding.map((item, idx) => {
            const done = onboardingStatus[item];
            return (
              <div
                key={idx}
                className="flex justify-between items-center p-4 bg-gray-50 border rounded-xl shadow-sm"
              >
                <span className="text-gray-800">{item}</span>
                <button
                  onClick={() => toggle(setOnboardingStatus, item)}
                  className={`px-6 py-2 rounded-xl font-semibold shadow ${
                    done
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {done ? "Completed" : "Mark Complete"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI OPERATIONAL ASSISTANT */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">AI Operational Assistant</h2>
        <p className="text-gray-800 text-lg leading-relaxed">{aiAdvice}</p>
      </section>

      {/* BACK */}
      <a
        href={`/deal-room/${id}/post-closing`}
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Post‑Closing Dashboard
      </a>
    </main>
  );
}
