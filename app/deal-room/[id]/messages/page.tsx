"use client";
"use client";



import Link from "next/link";
import { useEffect, useState } from "react";

export default function DealRoomMessagingPage({ params }: any) {
  const { id } = params;

type Thread = {
  id: string;
  buyerName: string;
  sellerName: string;
  lastMessage: string;
  date: string;
};

const [threads, setThreads] = useState<Thread[]>([]);

  useEffect(() => {
    // Demo-mode threads (replace with API later)
    const demoThreads = [
      {
        id: "thread-1",
        buyerName: "John Carter",
        sellerName: "Maria López",
        lastMessage: "Looking forward to the call tomorrow.",
        date: "2026-07-23 17:10",
      },
      {
        id: "thread-2",
        buyerName: "John Carter",
        sellerName: "Maria López",
        lastMessage: "Uploaded the lease agreement.",
        date: "2026-07-23 16:45",
      },
      {
        id: "thread-3",
        buyerName: "John Carter",
        sellerName: "System",
        lastMessage: "Call scheduled for July 24 at 15:00.",
        date: "2026-07-22 14:10",
      },
    ];

    setThreads(demoThreads);
  }, []);

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Messages</h1>
        <p className="text-gray-600 text-lg">
          All communication related to this deal room.
        </p>
      </header>

      {/* THREAD LIST */}
      <section className="space-y-6">
        {threads.length === 0 && (
          <p className="text-gray-500 text-center">No messages yet.</p>
        )}

        {threads.map((thread) => (
          <div
            key={thread.id}
            className="p-6 border rounded-xl bg-white shadow-sm space-y-3"
          >
            <h2 className="text-xl font-semibold">
              Buyer: {thread.buyerName}
            </h2>

            <p className="text-gray-700">
              <strong>Seller:</strong> {thread.sellerName}
            </p>

            <p className="text-gray-700">
              <strong>Last message:</strong> {thread.lastMessage}
            </p>

            <p className="text-gray-500 text-sm">{thread.date}</p>

            <Link
              href={`/deal-room/${id}/messages/${thread.id}`}
              className="inline-block mt-4 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium"
            >
              Open Conversation
            </Link>
          </div>
        ))}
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
