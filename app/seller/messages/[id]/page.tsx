"use client";
"use client";



import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function SellerMessagingThread() {
  const { id } = useParams();

  const [thread, setThread] = useState(null);
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState("");

  // Load conversation
  useEffect(() => {
    async function loadThread() {
      try {
        const res = await fetch(`/api/messages/thread/${id}`);
        const data = await res.json();

        setThread(data);
        setMessages(data.messages || []);
      } catch (err) {
        console.error("Failed to load thread:", err);
      }
    }

    loadThread();
  }, [id]);

  // Send message
  const sendMessage = async (e) => {
    e.preventDefault();

    if (!content.trim()) return;

    const res = await fetch("/api/messages/send", {
      method: "POST",
      body: JSON.stringify({
        conversationId: id,
        sender: "seller",
        content,
      }),
    });

    const newMessage = await res.json();

    setMessages((prev) => [...prev, newMessage]);
    setContent("");
  };

  if (!thread) {
    return (
      <main className="max-w-4xl mx-auto py-20 px-6">
        <h1 className="text-3xl font-bold">Loading conversation...</h1>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      {/* Header */}
      <section>
        <h1 className="text-4xl font-bold">{thread.subject}</h1>
        <p className="text-gray-600 mt-2">
          Conversation with buyer: {thread.buyerName}
        </p>
      </section>

      {/* Messages */}
      <section className="space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`p-4 rounded-xl max-w-xl ${
              msg.sender === "seller"
                ? "bg-blue-100 ml-auto"
                : "bg-gray-100 ml-0"
            }`}
          >
            <p className="text-sm text-gray-500 mb-1">
              {msg.sender === "seller" ? "You" : "Buyer"}
            </p>
            <p className="text-gray-800">{msg.content}</p>
            <p className="text-xs text-gray-400 mt-2">
              {new Date(msg.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </section>

      {/* Composer */}
      <section className="border rounded-xl p-6 bg-white shadow-sm">
        <form onSubmit={sendMessage} className="space-y-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border rounded-xl p-3 h-32"
            placeholder="Write a message..."
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Back */}
      <a
        href="/seller/messages"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Inbox
      </a>
    </main>
  );
}
