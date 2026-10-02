"use client";

import { useState, useEffect } from "react";

// ✅ Define Thread type
type Thread = {
  id: string;
  buyerName: string;
  businessName: string;
  lastMessage: string;
  date: string;
  unread: boolean;
};

export default function SellerMessagesOverviewPage() {
  const [threads, setThreads] = useState<Thread[]>([]);

  // ✅ Load demo threads (replace with API later)
  useEffect(() => {
    const demoThreads: Thread[] = [
      {
        id: "s1",
        buyerName: "John Carter",
        businessName: "Coffee Shop",
        lastMessage: "Looking forward to our next call.",
        date: "2026-09-10",
        unread: true,
      },
      {
        id: "s2",
        buyerName: "Maria López",
        businessName: "Tech Startup",
        lastMessage: "Please review the updated contract.",
        date: "2026-09-09",
        unread: false,
      },
      {
        id: "s3",
        buyerName: "Carlos Ruiz",
        businessName: "Bakery",
        lastMessage: "Can we schedule a transition call?",
        date: "2026-09-08",
        unread: true,
      },
    ];

    setThreads(demoThreads);
  }, []);

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Seller Messages</h1>
        <p className="text-gray-600 text-lg">
          Overview of your conversations with buyers.
        </p>
      </header>

      {/* THREAD LIST */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Conversation Threads</h2>
        <div className="space-y-4">
          {threads.map((t) => (
            <a
              key={t.id}
              href={`/seller/messages/${t.id}`}
              className={`block p-6 border rounded-xl shadow-sm transition ${
                t.unread ? "bg-yellow-50" : "bg-gray-50 hover:bg-gray-100"
              }`}
            >
              <p className="text-xl font-semibold">{t.buyerName}</p>
              <p className="text-gray-800">Business: {t.businessName}</p>
              <p className="text-gray-800">{t.lastMessage}</p>
              <p className="text-gray-500 text-sm">{t.date}</p>
              {t.unread && (
                <span className="inline-block mt-2 px-3 py-1 bg-red-600 text-white text-xs rounded-full">
                  Unread
                </span>
              )}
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
