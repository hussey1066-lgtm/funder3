"use client";
"use client";



import { useState } from "react";

export default function SellerMessageThread({ params }) {
  const { id } = params;

  // Demo conversation data
  const threads = {
    "1": {
      buyer: "John Carter",
      business: "Coffee Shop",
      messages: [
        { from: "buyer", text: "Hi, I'm interested in this business. Is it still available?" },
        { from: "seller", text: "Hi John! Yes, it's available. Happy to answer any questions." },
        { from: "buyer", text: "Great! Can you share the monthly revenue?" },
      ],
    },
    "2": {
      buyer: "Emily Stone",
      business: "Retail Store",
      messages: [
        { from: "buyer", text: "Can you share more financial details?" },
        { from: "seller", text: "Absolutely. What specifically would you like to know?" },
      ],
    },
    "3": {
      buyer: "Michael Reyes",
      business: "Gym",
      messages: [
        { from: "buyer", text: "I'd like to schedule a visit this week." },
        { from: "seller", text: "Sure! I can arrange a tour anytime after Wednesday." },
      ],
    },
  };

  const thread = threads[id];

  const [reply, setReply] = useState("");

  function sendMessage() {
    alert("Demo mode: Message sent!");
    setReply("");
  }

  if (!thread) {
    return (
      <main className="max-w-4xl mx-auto p-10">
        <h1 className="text-3xl font-bold">Conversation Not Found</h1>
        <p className="text-gray-600 mt-4">
          This conversation does not exist.
        </p>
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
          onClick={sendMessage}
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
