"use client";
"use client";



import Link from "next/link";
import { useEffect, useState } from "react";

export default function SellerMessagesInbox() {
  const [threads, setThreads] = useState([]);

  useEffect(() => {
    // Demo-mode threads (replace with API later)
    const demoThreads = [
      {
        id: "thread-1",
        buyerName: "John Carter",
        businessName: "Coffee Shop",
        lastMessage: "Hi, I'm interested in this business. Is it still available?",
        date: "2026-08-01",
        unread: true,
      },
      {
        id: "thread-2",
        buyerName: "Emily Stone",
        businessName: "Retail Store",
        lastMessage: "Can you share more financial details?",
        date: "2026-07-30",
        unread: false,
      },
      {
        id: "thread-3",
        buyerName: "Michael Reyes",
        businessName: "Gym",
        lastMessage: "I'd like to schedule a visit this week.",
        date: "2026-07-29",
        unread: false,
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
          Your conversations with buyers.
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
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{thread.buyerName}</h2>

              {thread.unread && (
                <span className="px-3 py-1 bg-red-600 text-white text-sm rounded-full">
                  New
                </span>
              )}
            </div>

            <p className="text-gray-700">
              <strong>Regarding:</strong> {thread.businessName}
            </p>

            <p className="text-gray-700">
              <strong>Last message:</strong> {thread.lastMessage}
            </p>

            <p className="text-gray-500 text-sm">{thread.date}</p>

            <Link
              href={`/seller/messages/${thread.id}`}
              className="inline-block mt-4 px-5 py-2 bg-blue-600 text-white rounded-lg"
            >
              Open Conversation
            </Link>
          </div>
        ))}
      </section>

      {/* Back */}
      <a
        href="/seller/dashboard"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Seller Dashboard
      </a>
    </main>
  );
}
