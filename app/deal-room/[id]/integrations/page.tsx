"use client";
"use client";



import { useState } from "react";

export default function DealRoomIntegrationsHub({ params }: any) {
  const { id } = params;

  // Demo-mode integrations (replace with API later)
  const initialIntegrations = [
    {
      id: "crm-hubspot",
      name: "HubSpot CRM",
      category: "CRM",
      connected: false,
    },
    {
      id: "crm-salesforce",
      name: "Salesforce",
      category: "CRM",
      connected: false,
    },
    {
      id: "crm-pipedrive",
      name: "Pipedrive",
      category: "CRM",
      connected: true,
    },
    {
      id: "cloud-drive",
      name: "Google Drive",
      category: "Cloud Storage",
      connected: true,
    },
    {
      id: "cloud-onedrive",
      name: "OneDrive",
      category: "Cloud Storage",
      connected: false,
    },
    {
      id: "cloud-dropbox",
      name: "Dropbox",
      category: "Cloud Storage",
      connected: false,
    },
    {
      id: "calendar-google",
      name: "Google Calendar",
      category: "Calendar",
      connected: true,
    },
    {
      id: "calendar-outlook",
      name: "Outlook Calendar",
      category: "Calendar",
      connected: false,
    },
    {
      id: "comm-slack",
      name: "Slack",
      category: "Communication",
      connected: true,
    },
    {
      id: "comm-teams",
      name: "Microsoft Teams",
      category: "Communication",
      connected: false,
    },
    {
      id: "comm-email",
      name: "Email Notifications",
      category: "Communication",
      connected: true,
    },
    {
      id: "export-webhook",
      name: "External Webhook",
      category: "API / Export",
      connected: false,
    },
  ];

  const [integrations, setIntegrations] = useState(initialIntegrations);

function toggleIntegration(id: string) {
    setIntegrations((prev) =>
      prev.map((i) => (i.id === id ? { ...i, connected: !i.connected } : i))
    );
  }

  const categories = [
    "CRM",
    "Cloud Storage",
    "Calendar",
    "Communication",
    "API / Export",
  ];

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Integrations Hub</h1>
        <p className="text-gray-600 text-lg">
          Connect external services to enhance your deal room workflow.
        </p>
      </header>

      {/* CATEGORY SECTIONS */}
      {categories.map((cat) => (
        <section key={cat} className="space-y-6">
          <h2 className="text-2xl font-bold">{cat}</h2>

          <div className="space-y-4">
            {integrations
              .filter((i) => i.category === cat)
              .map((i) => (
                <div
                  key={i.id}
                  className="p-6 border rounded-xl bg-white shadow-sm flex justify-between items-center"
                >
                  <div>
                    <p className="text-xl font-semibold">{i.name}</p>
                    <p className="text-gray-600 text-sm">{cat} Integration</p>
                  </div>

                  <button
                    onClick={() => toggleIntegration(i.id)}
                    className={`px-6 py-3 rounded-xl font-semibold shadow ${
                      i.connected
                        ? "bg-green-600 text-white hover:bg-green-700"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    } transition`}
                  >
                    {i.connected ? "Connected" : "Connect"}
                  </button>
                </div>
              ))}
          </div>
        </section>
      ))}

      {/* WEBHOOKS */}
      <section className="p-10 border rounded-xl bg-gray-50 shadow space-y-6">
        <h2 className="text-2xl font-bold">Webhooks & API</h2>
        <p className="text-gray-700">
          Configure outbound webhooks to sync deal room events with external
          systems.
        </p>

        <div className="p-6 bg-white border rounded-xl shadow-sm space-y-4">
          <p className="text-gray-800 font-medium">Webhook URL</p>
          <input
            type="text"
            placeholder="https://your-system.com/webhook"
            className="w-full border rounded-xl p-3"
          />

          <button className="px-10 py-4 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition">
            Save Webhook
          </button>
        </div>
      </section>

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
