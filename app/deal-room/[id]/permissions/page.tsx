"use client";
"use client";



import { useState } from "react";

export default function DealRoomPermissions({ params }) {
  const { id } = params;

  const [permissions, setPermissions] = useState({
    buyer: {
      canViewDocuments: true,
      canSendMessages: true,
      canScheduleCalls: true,
      ndaSigned: false,
      verified: false,
    },
    seller: {
      canViewBuyerInfo: true,
      canSendMessages: true,
      canUploadDocuments: true,
      verified: true,
    },
  });

  function toggle(role, field) {
    setPermissions((prev) => ({
      ...prev,
      [role]: {
        ...prev[role],
        [field]: !prev[role][field],
      },
    }));
  }

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Permissions</h1>
        <p className="text-gray-600 text-lg">
          Manage access and capabilities for this deal room.
        </p>
      </header>

      {/* BUYER PERMISSIONS */}
      <section className="p-8 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Buyer Permissions</h2>

        <div className="space-y-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={permissions.buyer.canViewDocuments}
              onChange={() => toggle("buyer", "canViewDocuments")}
              className="w-5 h-5"
            />
            <span className="text-lg">Can view documents</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={permissions.buyer.canSendMessages}
              onChange={() => toggle("buyer", "canSendMessages")}
              className="w-5 h-5"
            />
            <span className="text-lg">Can send messages</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={permissions.buyer.canScheduleCalls}
              onChange={() => toggle("buyer", "canScheduleCalls")}
              className="w-5 h-5"
            />
            <span className="text-lg">Can schedule calls</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={permissions.buyer.ndaSigned}
              onChange={() => toggle("buyer", "ndaSigned")}
              className="w-5 h-5"
            />
            <span className="text-lg">NDA signed</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={permissions.buyer.verified}
              onChange={() => toggle("buyer", "verified")}
              className="w-5 h-5"
            />
            <span className="text-lg">Buyer verified</span>
          </label>
        </div>
      </section>

      {/* SELLER PERMISSIONS */}
      <section className="p-8 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Seller Permissions</h2>

        <div className="space-y-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={permissions.seller.canViewBuyerInfo}
              onChange={() => toggle("seller", "canViewBuyerInfo")}
              className="w-5 h-5"
            />
            <span className="text-lg">Can view buyer information</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={permissions.seller.canSendMessages}
              onChange={() => toggle("seller", "canSendMessages")}
              className="w-5 h-5"
            />
            <span className="text-lg">Can send messages</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={permissions.seller.canUploadDocuments}
              onChange={() => toggle("seller", "canUploadDocuments")}
              className="w-5 h-5"
            />
            <span className="text-lg">Can upload documents</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={permissions.seller.verified}
              onChange={() => toggle("seller", "verified")}
              className="w-5 h-5"
            />
            <span className="text-lg">Seller verified</span>
          </label>
        </div>
      </section>

      {/* SAVE BUTTON */}
      <button
        onClick={() => alert("Demo mode: Permissions saved!")}
        className="w-full px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-blue-700 transition"
      >
        Save Permissions
      </button>

      {/* BACK */}
      <a
        href={`/deal-room/${id}/dashboard`}
        className="block text-gray-600 underline text-sm text-center"
      >
        Back to Deal Room Dashboard
      </a>
    </main>
  );
}
