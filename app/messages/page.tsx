"use client";
"use client";



import Link from "next/link";
import { useEffect, useState } from "react";

export default function MessagingInbox() {
  const [threads, setThreads] = useState([]);

  useEffect(() => {
    // Demo-mode threads (replace with API later)
    const demoThreads = [
      {
        id: "thread-1",
        sellerName: "Café Madrid",
        lastMessage: "Thanks for your interest. When would you like to visit?",
        date: "2026-08-01",
      },
      {
        id: "thread-2",
        sellerName: "Murcia Retail Group",
        lastMessage: "We can share the financials once NDA is signed.",
        date: "2026-07-30",
      },
      {
        id: "thread-3",
        sellerName: "Alicante Property Holdings",
        lastMessage: "The property is available for viewing next week.",
        date: "2026-07-29",
      },
    ];

    setThreads(demoThreads);
  }, []);

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      {/* Header */}
      <section>
        <h1 className="text-4xl font-bold">Messages</h1>
        <p className="text-gray-600 text-lg mt-2">
          View and manage conversations with sellers.
        </p>
      </section>

      {/* Inbox */}
      <section className="space-y-6">
        {threads.length === 0 && (
          <p className="text-gray-500 text-center">No messages yet.</p>
        )}

        {threads.map((thread) => (
          <div
            key={thread.id}
            className="border rounded-xl p-6 bg-white shadow-sm space-y-3"
          >
            <h2 className="text-xl font-semibold">{thread.sellerName}</h2>

            <p className="text-gray-700">
              <strong>Last message:</strong> {thread.lastMessage}
            </p>

            <p className="text-gray-500 text-sm">{thread.date}</p>

            <Link
              href={`/messages/${thread.id}`}
              className="inline-block mt-4 px-5 py-2 bg-blue-600 text-white rounded-lg"
            >
              Open Conversation
            </Link>
          </div>
        ))}
      </section>

      {/* Back */}
      <a
        href="/buyer/dashboard"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Dashboard
      </a>
    </main>
  );
}
