"use client";

import { useState } from "react";

type ChatMessage = {
  from: string;
  text: string;
  time: string;
};

export default async function DealRoomTransitionSupport({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const supportContacts = [
    {
      role: "Seller",
      name: "Maria López",
      email: "seller.support@example.com",
      responseTime: "Typically responds within 4 hours",
    },
    {
      role: "Advisor",
      name: "Daniel Ruiz",
      email: "advisor@example.com",
      responseTime: "Typically responds within 12 hours",
    },
    {
      role: "Tech Support",
      name: "Funder Support Team",
      email: "support@funder.com",
      responseTime: "Typically responds within 1 hour",
    },
  ];

  const faqs = [
    {
      q: "How do I access the POS system?",
      a: "Credentials are available in the Operational Handover module under 'POS System Credentials'.",
    },
    {
      q: "Where can I find supplier contact details?",
      a: "Supplier contacts are listed in the Operational Handover module under 'Supplier Handover'.",
    },
    {
      q: "How do I schedule a transition call?",
      a: "Use the scheduling link provided by the seller or request one through the support center.",
    },
    {
      q: "What documents should I review first?",
      a: "Start with the Operational Procedures Manual and Employee Onboarding Pack.",
    },
  ];

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");

  function sendMessage() {
    if (!input.trim()) return;

    const newMessage: ChatMessage = {
      from: "Buyer",
      text: input,
      time: new Date().toLocaleString(),
    };

    const aiReply: ChatMessage = {
      from: "AI Support",
      text:
        "Thanks for your message. I’ll help you with that. If this requires seller or advisor input, I’ll route it to the correct party.",
      time: new Date().toLocaleString(),
    };

    setMessages((prev) => [...prev, newMessage, aiReply]);
    setInput("");
  }

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Transition Support Center</h1>
        <p className="text-gray-600 text-lg">
          Your central hub for post‑closing support, communication, and guidance.
        </p>
      </header>

      {/* SUPPORT CONTACTS */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Support Contacts</h2>
        <div className="space-y-6">
          {supportContacts.map((c, idx) => (
            <div
              key={idx}
              className="p-6 bg-gray-50 border rounded-xl shadow-sm space-y-2"
            >
              <p className="text-xl font-semibold">{c.role}</p>
              <p className="text-gray-800">{c.name}</p>
              <p className="text-gray-700 text-sm">{c.email}</p>
              <p className="text-gray-500 text-sm">{c.responseTime}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((f, idx) => (
            <div
              key={idx}
              className="p-6 bg-gray-50 border rounded-xl shadow-sm space-y-2"
            >
              <p className="font-semibold text-gray-800">{f.q}</p>
              <p className="text-gray-700">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SUPPORT CHAT */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Support Chat</h2>
        <div className="space-y-4 max-h-96 overflow-y-auto border p-4 rounded-xl bg-gray-50">
          {messages.map((m, idx) => (
            <div key={idx} className="space-y-1 p-3 border-b">
              <div className="flex justify-between">
                <span className="font-semibold">{m.from}</span>
                <span className="text-gray-500 text-sm">{m.time}</span>
              </div>
              <p className="text-gray-800">{m.text}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-4">
          <input
            className="flex-1 border rounded-xl p-3 text-lg"
            placeholder="Ask a question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            onClick={sendMessage}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition"
          >
            Send
          </button>
        </div>
      </section>

      {/* AI ADVICE */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">AI Transition Assistant</h2>
        <p className="text-gray-800 text-lg leading-relaxed">
          Transition is progressing well. Continue coordinating with suppliers,
          complete onboarding tasks, and ensure all operational credentials are
          transferred. If you need help, message the support center anytime.
        </p>
      </section>

      {/* BACK */}
      <a
        href={`/deal-room/${id}/post-closing`}
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Post‑Closing Dashboard
      </a>
    </main>
  );
}
