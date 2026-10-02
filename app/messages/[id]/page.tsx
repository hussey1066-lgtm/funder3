"use client";

import { useState, useEffect } from "react";

// ✅ Define Message type
type Message = {
  id: string;
  from: string;
  content: string;
  time: string;
};

export default async function MessagesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [messages, setMessages] = useState<Message[]>([]);
  const [content, setContent] = useState("");

  // ✅ Load conversation thread from API
  useEffect(() => {
    async function loadThread() {
      try {
        const res = await fetch(`/api/messages/thread/${id}`);
        if (!res.ok) throw new Error("Failed to fetch thread");
        const data = await res.json();

        // Expecting { messages: [...] } from your GET Thread API
        setMessages(data.messages || []);
      } catch (err) {
        console.error("Thread load error:", err);
      }
    }

    loadThread();
  }, [id]);

  // ✅ Explicitly typed event parameter
  const sendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!content.trim()) return;

    const newMessage: Message = {
      id: `${messages.length + 1}`,
      from: "Buyer",
      content,
      time: new Date().toLocaleString(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setContent("");
  };

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-10">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Messages</h1>
        <p className="text-gray-600 text-lg">
          Conversation thread for deal room {id}.
        </p>
      </header>

      {/* MESSAGE LIST */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Conversation</h2>
        <div className="space-y-4 max-h-96 overflow-y-auto border p-4 rounded-xl bg-gray-50">
          {messages.map((m) => (
            <div key={m.id} className="space-y-1 p-3 border-b">
              <div className="flex justify-between">
                <span className="font-semibold">{m.from}</span>
                <span className="text-gray-500 text-sm">{m.time}</span>
              </div>
              <p className="text-gray-800">{m.content}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SEND MESSAGE FORM */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Send a Message</h2>
        <form onSubmit={sendMessage} className="space-y-4">
          <textarea
            className="w-full border rounded-xl p-3"
            placeholder="Type your message..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition"
          >
            Send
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
