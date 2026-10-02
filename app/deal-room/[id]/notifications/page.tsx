"use client";
"use client";



import { useState } from "react";
import Link from "next/link";

export default function DealRoomNotifications({ params }: any) {
  const { id } = params;

  // Demo-mode notifications (replace with API later)
  const initialNotifications = [
    {
      id: "n1",
      type: "document",
      title: "New Document Uploaded",
      text: "Seller uploaded Lease Agreement.pdf",
      time: "2026-07-23 16:45",
      read: false,
    },
    {
      id: "n2",
      type: "message",
      title: "New Message from Buyer",
      text: "Buyer: Looking forward to the call.",
      time: "2026-07-23 17:10",
      read: false,
    },
    {
      id: "n3",
      type: "activity",
      title: "Call Scheduled",
      text: "Call scheduled for July 24 at 15:00.",
      time: "2026-07-22 14:10",
      read: true,
    },
    {
      id: "n4",
      type: "compliance",
      title: "Compliance Alert",
      text: "Buyer attempted to access restricted document.",
      time: "2026-07-23 17:05",
      read: true,
    },
    {
      id: "n5",
      type: "automation",
      title: "Automation Triggered",
      text: "Checklist task auto-assigned to Buyer.",
      time: "2026-07-23 17:15",
      read: false,
    },
  ];

  const [notifications, setNotifications] = useState(initialNotifications);

function markRead(id: string) {
  setNotifications((prev) =>
    prev.map((n) => (n.id === id ? { ...n, read: true } : n))
  );
}
function markAllRead() {
  setNotifications((prev) =>
    prev.map((n) => ({ ...n, read: true }))
  );
}

function badge(type: string) {
    switch (type) {
      case "document":
        return "bg-blue-600 text-white";
      case "message":
        return "bg-green-600 text-white";
      case "activity":
        return "bg-gray-700 text-white";
      case "compliance":
        return "bg-red-600 text-white";
      case "automation":
        return "bg-purple-600 text-white";
      default:
        return "bg-gray-600 text-white";
    }
  }

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="flex justify-between items-center">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">Notifications Center</h1>
          <p className="text-gray-600 text-lg">
            All alerts and updates for this deal room.
          </p>
        </div>

        <button
          onClick={markAllRead}
          className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition"
        >
          Mark All as Read
        </button>
      </header>

      {/* NOTIFICATIONS LIST */}
      <section className="space-y-6">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`p-6 border rounded-xl bg-white shadow-sm space-y-3 ${
              !n.read ? "border-blue-500" : ""
            }`}
          >
            <div className="flex justify-between">
              <span className="font-semibold text-lg">{n.title}</span>
              <span className="text-gray-500 text-sm">{n.time}</span>
            </div>

            <p className="text-gray-800">{n.text}</p>

            <div className="flex items-center gap-4">
              <span
                className={`px-3 py-1 text-sm rounded-full ${badge(n.type)}`}
              >
                {n.type.charAt(0).toUpperCase() + n.type.slice(1)}
              </span>

              {!n.read && (
                <button
                  onClick={() => markRead(n.id)}
                  className="px-4 py-2 bg-gray-200 rounded-lg text-sm font-medium"
                >
                  Mark Read
                </button>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* SETTINGS SHORTCUT */}
      <section className="p-10 border rounded-xl bg-gray-50 shadow space-y-4 text-center">
        <h2 className="text-2xl font-bold">Notification Settings</h2>
        <p className="text-gray-700">
          Customize which notifications you receive.
        </p>

        <Link
          href={`/deal-room/${id}/settings`}
          className="inline-block mt-4 px-10 py-4 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition"
        >
          Open Settings
        </Link>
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
