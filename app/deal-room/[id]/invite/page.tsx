"use client";
"use client";



import { useState } from "react";

export default function DealRoomInvite({ params }: any) {
  const { id } = params;

  const [email, setEmail] = useState("");
  const [role, setRole] = useState("buyer");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const sendInvite = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Demo mode: simulate sending
    setSent(true);
  };

  if (sent) {
    return (
      <main className="max-w-4xl mx-auto py-20 px-6 space-y-16 text-center">
        <h1 className="text-4xl font-bold">Invitation Sent</h1>
        <p className="text-gray-700 text-lg">
          Your invitation has been sent to <strong>{email}</strong>.
        </p>

        <p className="text-gray-600">
          They will receive instructions to join the deal room and complete
          onboarding.
        </p>

        <a
          href={`/deal-room/${id}/dashboard`}
          className="inline-block mt-10 px-10 py-4 bg-blue-600 text-white rounded-xl font-semibold"
        >
          Back to Deal Room Dashboard
        </a>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2 text-center">
        <h1 className="text-4xl font-bold">Invite Participant</h1>
        <p className="text-gray-600 text-lg">
          Invite a buyer or seller to join this deal room.
        </p>
      </header>

      {/* FORM */}
      <form
        onSubmit={sendInvite}
        className="border rounded-xl p-10 bg-white shadow-sm space-y-10"
      >
        {/* EMAIL */}
        <div className="space-y-3">
          <label className="text-lg font-medium">Email Address</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-xl p-3 text-lg"
            placeholder="participant@example.com"
          />
        </div>

        {/* ROLE */}
        <div className="space-y-3">
          <label className="text-lg font-medium">Role</label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border rounded-xl p-3 text-lg"
          >
            <option value="buyer">Buyer</option>
            <option value="seller">Seller</option>
          </select>
        </div>

        {/* MESSAGE */}
        <div className="space-y-3">
          <label className="text-lg font-medium">Optional Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border rounded-xl p-3 h-32 text-lg"
            placeholder="Write a custom message (optional)"
          />
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          className="w-full px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl shadow hover:bg-blue-700 transition"
        >
          Send Invitation
        </button>
      </form>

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
