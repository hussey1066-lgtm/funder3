"use client";
"use client";



import { useState } from "react";

export default function BuyerBilling() {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const invoices = [
    {
      id: "INV-001",
      date: "2026-07-12",
      amount: "€29.00",
      status: "Paid",
    },
    {
      id: "INV-002",
      date: "2026-06-12",
      amount: "€29.00",
      status: "Paid",
    },
    {
      id: "INV-003",
      date: "2026-05-12",
      amount: "€29.00",
      status: "Paid",
    },
  ];

  function savePaymentMethod() {
    if (!cardNumber || !expiry || !cvv) {
      alert("Please fill in all fields");
      return;
    }

    alert("Payment method saved (demo mode)");
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Billing & Payments</h1>
        <p className="text-gray-600 text-lg mt-2">
          Manage your subscription, payment methods, and invoices.
        </p>
      </section>

      {/* Subscription Section */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Subscription</h2>

        <p className="text-gray-700">
          You are currently subscribed to the <strong>Buyer Premium Plan</strong>.
        </p>

        <p className="text-gray-500 text-sm">
          Renews automatically every month.
        </p>

        <button className="px-6 py-3 bg-red-600 text-white rounded-xl mt-4">
          Cancel Subscription
        </button>
      </section>

      {/* Payment Method */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Payment Method</h2>

        <div className="space-y-4">
          <div>
            <label className="font-semibold">Card Number</label>
            <input
              className="block w-full border rounded-lg p-3 mt-1"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
            />
          </div>

          <div>
            <label className="font-semibold">Expiry Date</label>
            <input
              className="block w-full border rounded-lg p-3 mt-1"
              placeholder="MM/YY"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
            />
          </div>

          <div>
            <label className="font-semibold">CVV</label>
            <input
              className="block w-full border rounded-lg p-3 mt-1"
              placeholder="123"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
            />
          </div>
        </div>

        <button
          onClick={savePaymentMethod}
          className="px-6 py-3 bg-blue-600 text-white rounded-xl"
        >
          Save Payment Method
        </button>
      </section>

      {/* Invoice History */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Invoice History</h2>

        <div className="space-y-4">
          {invoices.map((inv) => (
            <div
              key={inv.id}
              className="p-5 border rounded-xl bg-gray-50 shadow-sm"
            >
              <p><strong>ID:</strong> {inv.id}</p>
              <p><strong>Date:</strong> {inv.date}</p>
              <p><strong>Amount:</strong> {inv.amount}</p>
              <p><strong>Status:</strong> {inv.status}</p>

              <button className="mt-3 px-5 py-2 border rounded-lg">
                Download Invoice
              </button>
            </div>
          ))}
        </div>
      </section>

      <a
        href="/buyer/dashboard"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Dashboard
      </a>
    </main>
  );
}
