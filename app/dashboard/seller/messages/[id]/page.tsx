"use client";

import { useState } from "react";

export default function SellerMessageThread({ params }: any) {
  const { id } = params;
  const [reply, setReply] = useState("");

  // Demo conversation data: multiple threads
  const demoThreads: Record<string, {
    business: string;
    buyer: string;
    messages: { from: string; text: string }[];
  }> = {
    "1": {
      business: "Coffee Supplies Ltd",
      buyer: "Alice",
      messages: [
        { from: "seller", text: "Hello Alice, thanks for your order." },
        { from: "buyer", text: "When will it ship?" },
        { from: "seller", text: "It will ship tomorrow morning." },
      ],
    },
    "2": {
      business: "Office Furniture Co",
      buyer: "Bob",
      messages: [
        { from: "buyer", text: "Do you have bulk discounts?" },
        { from: "seller", text: "Yes, we offer 10% off for 20+ units." },
      ],
    },
    "3": {
      business: "Tech Gadgets Inc",
      buyer: "Charlie",
      messages: [
        { from: "seller", text: "Hi Charlie, your invoice is attached." },
        { from: "buyer", text: "Got it, thanks." },
      ],
    },
  };

  const thread = demoThreads[id];

  if (!thread) {
    return (
      <main className="max-w-4xl mx-auto p-10">
        <h1 className="text-3xl font-bold">Conversation Not Found</h1>
        <p className="text-gray-600 mt-4">This conversation does not exist.</p>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-12">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{thread.business}</h1>
        <p className="text-gray-600">Conversation with {thread.buyer}</p>
      </header>

      {/* MESSAGES */}
      <section className="space-y-6">
        {thread.messages.map((m, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-xl max-w-xl ${
              m.from === "seller"
                ? "bg-blue-600 text-white ml-auto"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            {m.text}
          </div>
        ))}
      </section>

      {/* REPLY BOX */}
      <section className="space-y-4">
        <textarea
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          className="w-full border rounded-lg p-3 h-32"
          placeholder="Write your message..."
        />

        <button
          onClick={() => console.log("sendMessage")}
          className="w-full px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-blue-700 transition"
        >
          Send Reply
        </button>

        <a
          href="/dashboard/seller/messages"
          className="block text-gray-600 underline text-sm text-center"
        >
          Back to Messages
        </a>
      </section>
    </main>
  );
}
