"use client";

import { useState } from "react";

// ✅ Define form type
type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function SellerSupportContactPage() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // ✅ Explicitly typed change handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  function handleSubmit() {
    alert(`Support request submitted by ${form.name} (${form.email})`);
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-10">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Contact Support</h1>
        <p className="text-gray-600 text-lg">
          Reach out to our support team for assistance.
        </p>
      </header>

      {/* FORM */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <div className="space-y-4">
          <input
            name="name"
            className="w-full border rounded-xl p-3"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            name="email"
            className="w-full border rounded-xl p-3"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            name="subject"
            className="w-full border rounded-xl p-3"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
          />
          <textarea
            name="message"
            className="w-full border rounded-xl p-3"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
          />
          <button
            onClick={handleSubmit}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition"
          >
            Submit Request
          </button>
        </div>
      </section>

      {/* BACK */}
      <a
        href="/seller/dashboard"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Seller Dashboard
      </a>
    </main>
  );
}
