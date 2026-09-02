"use client";
"use client";



import { useState } from "react";

export default function BuyerMessageThread({ params }: any) {
  const { id } = params;

  // Demo conversation
  const [messages, setMessages] = useState([
    {
      from: "seller",
      name: "Maria Lopez",
      text: "Hi! Thanks for your interest. When would you like to visit the business?",
      time: "09:12",
    },
    {
      from: "buyer",
      name: "You",
      text: "Hi Maria, I’d like to know more about the financials first.",
      time: "09:15",
    },
  ]);

  const [input, setInput] = useState("");

  function sendMessage() {
    if (!input.trim()) return;

    const newMsg = {
      from: "buyer",
      name: "You",
      text: input,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages([...messages, newMsg]);
    setInput("");
  }

  return (
    <main className="max-w-3xl mx-auto py-20 px-6 space-y-10">
      <h1 className="text-3xl font-bold">Conversation</h1>
      <p className="text-gray-600">Chat with the seller about this opportunity.</p>

      <div className="space-y-6">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-4 rounded-xl max-w-xl ${
              msg.from === "buyer"
                ? "bg-blue-100 ml-auto"
                : "bg-gray-100"
            }`}
          >
            <p className="font-semibold">{msg.name}</p>
            <p className="mt-1">{msg.text}</p>
            <p className="text-xs text-gray-500 mt-2">{msg.time}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-4 mt-10">
        <input
          className="flex-1 border rounded-xl p-3"
          placeholder="Write a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={sendMessage}
          className="px-6 py-3 bg-blue-600 text-white rounded-xl"
        >
          Send
        </button>
      </div>
    </main>
  );
}
