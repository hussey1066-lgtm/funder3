"use client";

import { useState, useEffect } from "react";

// ✅ Define Thread type
type Thread = {
  id: string;
  sellerName: string;
  lastMessage: string;
  date: string;
};

export default function MessagesOverviewPage() {
  const [threads, setThreads] = useState<Thread[]>([]);

  // ✅ Load demo threads (replace with API later)
  useEffect(() => {
    const demoThreads: Thread[] = [
      {
        id: "t1",
        sellerName: "Maria López",
        lastMessage: "Looking forward to our next call.",
        date: "2026-09-10",
      },
      {
        id: "t2",
        sellerName: "Carlos Ruiz",
        lastMessage: "Please review the updated contract.",
        date: "2026-09-09",
      },
      {
        id: "t3",
        sellerName: "Daniel Ruiz",
        lastMessage: "Can we schedule a transition call?",
        date: "2026-09-08",
      },
    ];

    setThreads(demoThreads);
  }, []);

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Messages</h1>
        <p className="text-gray-600 text-lg">
          Overview of your conversations with sellers and advisors.
        </p>
      </header>

      {/* THREAD LIST */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Conversation Threads</h2>
        <div className="space-y-4">
          {threads.map((t) => (
            <a
              key={t.id}
              href={`/messages/${t.id}`}
              className="block p-6 bg-gray-50 border rounded-xl shadow-sm hover:bg-gray-100 transition"
            >
              <p className="text-xl font-semibold">{t.sellerName}</p>
              <p className="text-gray-800">{t.lastMessage}</p>
              <p className="text-gray-500 text-sm">{t.date}</p>
            </a>
          ))}
        </div>
      </section>

      {/* BACK */}
      <a
        href="/deal-room/dashboard"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Deal Room Dashboard
      </a>
    </main>
  );
}
