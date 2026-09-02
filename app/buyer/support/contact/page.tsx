"use client";
"use client";



import { useState } from "react";

export default function BuyerSupportContact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("general");
  const [message, setMessage] = useState("");

  function submit() {
    if (!name || !email || !message) {
      alert("Please fill in all required fields.");
      return;
    }

    alert("Your message has been sent. Our support team will contact you shortly.");
    setName("");
    setEmail("");
    setTopic("general");
    setMessage("");
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Contact Support</h1>
        <p className="text-gray-600 text-lg mt-2">
          Reach out to our support team for help with your buyer account.
        </p>
      </section>

      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Send Us a Message</h2>

        <div className="space-y-4">
          <div>
            <label className="font-semibold">Your Name</label>
            <input
              className="block w-full border rounded-lg p-3 mt-1"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="font-semibold">Email Address</label>
            <input
              className="block w-full border rounded-lg p-3 mt-1"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="font-semibold">Topic</label>
            <select
              className="block w-full border rounded-lg p-3 mt-1"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              <option value="general">General Inquiry</option>
              <option value="account">Account & Profile</option>
              <option value="listings">Listings & Searches</option>
              <option value="messaging">Messaging</option>
              <option value="billing">Billing & Payments</option>
            </select>
          </div>

          <div>
            <label className="font-semibold">Message</label>
            <textarea
              className="block w-full border rounded-lg p-3 mt-1 h-40"
              placeholder="Describe your issue or question..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
        </div>

        <button
          onClick={submit}
          className="px-6 py-3 bg-blue-600 text-white rounded-xl"
        >
          Send Message
        </button>
      </section>

      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-4">
        <h2 className="text-2xl font-semibold">Other Ways to Reach Us</h2>

        <p className="text-gray-700">
          <strong>Email:</strong> support@funder.com  
        </p>

        <p className="text-gray-700">
          <strong>Phone:</strong> +34 900 123 456  
        </p>

        <p className="text-gray-700">
          <strong>Hours:</strong> Monday–Friday, 9:00–18:00 CET  
        </p>
      </section>

      <a
        href="/buyer/support"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Support Center
      </a>
    </main>
  );
}
