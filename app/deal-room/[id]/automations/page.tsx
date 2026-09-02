"use client";
"use client";



import { useState } from "react";

export default function DealRoomAutomations({ params }) {
  const { id } = params;

  // Demo-mode automations (replace with API later)
  const initialAutomations = [
    {
      id: "a1",
      name: "Notify Seller When Buyer Views Document",
      trigger: "Document Viewed",
      action: "Send Notification to Seller",
      enabled: true,
    },
    {
      id: "a2",
      name: "Auto-Assign Checklist Task After Upload",
      trigger: "Document Uploaded",
      action: "Assign Task to Buyer",
      enabled: true,
    },
    {
      id: "a3",
      name: "Lock Financials Until NDA Signed",
      trigger: "NDA Signed",
      action: "Unlock Financial Documents",
      enabled: false,
    },
    {
      id: "a4",
      name: "Notify Buyer When Seller Responds",
      trigger: "Message Received",
      action: "Send Notification to Buyer",
      enabled: true,
    },
    {
      id: "a5",
      name: "Flag Suspicious Activity",
      trigger: "Permission Change",
      action: "Create Compliance Alert",
      enabled: true,
    },
  ];

  const [automations, setAutomations] = useState(initialAutomations);

  function toggleAutomation(id) {
    setAutomations((prev) =>
      prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a))
    );
  }

  const [newAutomation, setNewAutomation] = useState({
    name: "",
    trigger: "Document Uploaded",
    action: "Send Notification",
  });

  function addAutomation(e) {
    e.preventDefault();

    const id = "a" + (automations.length + 1);

    setAutomations((prev) => [
      ...prev,
      {
        id,
        name: newAutomation.name,
        trigger: newAutomation.trigger,
        action: newAutomation.action,
        enabled: true,
      },
    ]);

    setNewAutomation({
      name: "",
      trigger: "Document Uploaded",
      action: "Send Notification",
    });
  }

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Workflow Automations</h1>
        <p className="text-gray-600 text-lg">
          Automate tasks, notifications, and compliance actions for this deal room.
        </p>
      </header>

      {/* AUTOMATION LIST */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Active Automations</h2>

        <div className="space-y-4">
          {automations.map((auto) => (
            <div
              key={auto.id}
              className="p-6 border rounded-xl bg-white shadow-sm space-y-4"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xl font-semibold">{auto.name}</p>
                  <p className="text-gray-600">
                    <strong>Trigger:</strong> {auto.trigger}
                  </p>
                  <p className="text-gray-600">
                    <strong>Action:</strong> {auto.action}
                  </p>
                </div>

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={auto.enabled}
                    onChange={() => toggleAutomation(auto.id)}
                    className="w-5 h-5"
                  />
                  <span className="text-lg">
                    {auto.enabled ? "Enabled" : "Disabled"}
                  </span>
                </label>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ADD AUTOMATION */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-10">
        <h2 className="text-2xl font-bold">Create Automation</h2>

        <form onSubmit={addAutomation} className="space-y-6">
          {/* NAME */}
          <div className="space-y-3">
            <label className="text-lg font-medium">Automation Name</label>
            <input
              type="text"
              required
              value={newAutomation.name}
              onChange={(e) =>
                setNewAutomation((prev) => ({ ...prev, name: e.target.value }))
              }
              className="w-full border rounded-xl p-3 text-lg"
              placeholder="e.g., Notify Buyer When Document Uploaded"
            />
          </div>

          {/* TRIGGER */}
          <div className="space-y-3">
            <label className="text-lg font-medium">Trigger</label>
            <select
              value={newAutomation.trigger}
              onChange={(e) =>
                setNewAutomation((prev) => ({ ...prev, trigger: e.target.value }))
              }
              className="w-full border rounded-xl p-3 text-lg"
            >
              <option>Document Uploaded</option>
              <option>Document Viewed</option>
              <option>Message Received</option>
              <option>NDA Signed</option>
              <option>Verification Completed</option>
              <option>Permission Change</option>
              <option>Checklist Updated</option>
            </select>
          </div>

          {/* ACTION */}
          <div className="space-y-3">
            <label className="text-lg font-medium">Action</label>
            <select
              value={newAutomation.action}
              onChange={(e) =>
                setNewAutomation((prev) => ({ ...prev, action: e.target.value }))
              }
              className="w-full border rounded-xl p-3 text-lg"
            >
              <option>Send Notification</option>
              <option>Assign Checklist Task</option>
              <option>Lock Document</option>
              <option>Unlock Document</option>
              <option>Create Compliance Alert</option>
              <option>Send Auto-Message</option>
            </select>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl shadow hover:bg-blue-700 transition"
          >
            Add Automation
          </button>
        </form>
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
