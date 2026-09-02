"use client";
"use client";



import { useState } from "react";

export default function DealRoomSettings({ params }) {
  const { id } = params;

  const [settings, setSettings] = useState({
    notifications: {
      buyerMessages: true,
      sellerMessages: true,
      documentUploads: true,
      systemEvents: true,
    },
    access: {
      buyerCanViewDocuments: true,
      buyerCanSendMessages: true,
      sellerCanUploadDocuments: true,
      sellerCanSendMessages: true,
    },
    compliance: {
      ndaRequired: true,
      buyerVerified: false,
      sellerVerified: true,
    },
    visibility: {
      showFinancials: true,
      showLease: true,
      showEmployeeList: false,
    },
    messaging: {
      allowAttachments: true,
      allowVoiceNotes: false,
    },
  });

  function toggle(section, field) {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: !prev[section][field],
      },
    }));
  }

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Settings</h1>
        <p className="text-gray-600 text-lg">
          Configure preferences and access for this deal room.
        </p>
      </header>

      {/* NOTIFICATIONS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Notifications</h2>

        <div className="space-y-4">
          {Object.entries(settings.notifications).map(([key, value]) => (
            <label key={key} className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={value}
                onChange={() => toggle("notifications", key)}
                className="w-5 h-5"
              />
              <span className="text-lg capitalize">
                {key.replace(/([A-Z])/g, " $1")}
              </span>
            </label>
          ))}
        </div>
      </section>

      {/* ACCESS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Access Controls</h2>

        <div className="space-y-4">
          {Object.entries(settings.access).map(([key, value]) => (
            <label key={key} className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={value}
                onChange={() => toggle("access", key)}
                className="w-5 h-5"
              />
              <span className="text-lg capitalize">
                {key.replace(/([A-Z])/g, " $1")}
              </span>
            </label>
          ))}
        </div>
      </section>

      {/* COMPLIANCE */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Compliance</h2>

        <div className="space-y-4">
          {Object.entries(settings.compliance).map(([key, value]) => (
            <label key={key} className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={value}
                onChange={() => toggle("compliance", key)}
                className="w-5 h-5"
              />
              <span className="text-lg capitalize">
                {key.replace(/([A-Z])/g, " $1")}
              </span>
            </label>
          ))}
        </div>
      </section>

      {/* DOCUMENT VISIBILITY */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Document Visibility</h2>

        <div className="space-y-4">
          {Object.entries(settings.visibility).map(([key, value]) => (
            <label key={key} className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={value}
                onChange={() => toggle("visibility", key)}
                className="w-5 h-5"
              />
              <span className="text-lg capitalize">
                {key.replace(/([A-Z])/g, " $1")}
              </span>
            </label>
          ))}
        </div>
      </section>

      {/* MESSAGING */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Messaging Preferences</h2>

        <div className="space-y-4">
          {Object.entries(settings.messaging).map(([key, value]) => (
            <label key={key} className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={value}
                onChange={() => toggle("messaging", key)}
                className="w-5 h-5"
              />
              <span className="text-lg capitalize">
                {key.replace(/([A-Z])/g, " $1")}
              </span>
            </label>
          ))}
        </div>
      </section>

      {/* SAVE */}
      <button
        onClick={() => alert("Demo mode: Settings saved!")}
        className="w-full px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-blue-700 transition"
      >
        Save Settings
      </button>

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
