"use client";
"use client";



import { useState } from "react";

export default function SellerSupportContact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been sent. Our support team will contact you shortly.");
  };

  return (
    <main className="max-w-3xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Contact Seller Support</h1>
        <p className="text-gray-600 text-lg mt-2">
          Reach out to our support team for help with listings, documents, billing, or technical issues.
        </p>
      </section>

      {/* Contact Form */}
      <section className="border rounded-xl p-8 bg-white shadow-sm space-y-8">
        <h2 className="text-2xl font-semibold">Send Us a Message</h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Your Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border rounded-xl p-3"
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Email Address</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-xl p-3"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Subject</label>
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              className="w-full border rounded-xl p-3"
              placeholder="Billing issue, listing help, etc."
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              className="w-full border rounded-xl p-3 h-40"
              placeholder="Describe your issue..."
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Additional Support Options */}
      <section className="border rounded-xl p-8 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Other Support Options</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Check the <a href="/seller/support" className="text-blue-600 underline">Seller Support Center</a> for FAQs.</li>
          <li>Review help pages for listings, documents, billing, or technical issues.</li>
          <li>Ensure your seller profile is complete for faster support resolution.</li>
        </ul>
      </section>

      <a
        href="/seller/support"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Seller Support Center
      </a>
    </main>
  );
}
