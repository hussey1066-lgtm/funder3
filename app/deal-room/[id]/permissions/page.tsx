"use client";

import { useState } from "react";

// Permission type definitions
type BuyerPermissions = {
  canViewDocuments: boolean;
  canSendMessages: boolean;
  canScheduleCalls: boolean;
  ndaSigned: boolean;
  verified: boolean;
};

type SellerPermissions = {
  canViewBuyerInfo: boolean;
  canSendMessages: boolean;
  canUploadDocuments: boolean;
  verified: boolean;
};

type Permissions = {
  buyer: BuyerPermissions;
  seller: SellerPermissions;
};

export default async function DealRoomPermissions({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [permissions, setPermissions] = useState<Permissions>({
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

  // ✅ toggle with safe indexing
  function toggle(
    role: keyof Permissions,
    field: keyof BuyerPermissions | keyof SellerPermissions
  ) {
    setPermissions((prev) => {
      const updatedRole = { ...prev[role] } as any; // safe cast
      updatedRole[field] = !updatedRole[field];
      return {
        ...prev,
        [role]: updatedRole,
      };
    });
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Permissions Management</h1>
        <p className="text-gray-600">
          Manage buyer and seller permissions for deal room {id}.
        </p>
      </header>

      {/* Buyer Permissions */}
      <section className="p-6 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">Buyer Permissions</h2>
        {Object.keys(permissions.buyer).map((field) => {
          const typedField = field as keyof BuyerPermissions;
          return (
            <div
              key={field}
              className="flex justify-between items-center p-4 bg-gray-50 border rounded-xl shadow-sm"
            >
              <span className="text-gray-800">{field}</span>
              <button
                onClick={() => toggle("buyer", typedField)}
                className={`px-6 py-2 rounded-xl font-semibold shadow ${
                  permissions.buyer[typedField]
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {permissions.buyer[typedField] ? "Enabled" : "Disabled"}
              </button>
            </div>
          );
        })}
      </section>

      {/* Seller Permissions */}
      <section className="p-6 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">Seller Permissions</h2>
        {Object.keys(permissions.seller).map((field) => {
          const typedField = field as keyof SellerPermissions;
          return (
            <div
              key={field}
              className="flex justify-between items-center p-4 bg-gray-50 border rounded-xl shadow-sm"
            >
              <span className="text-gray-800">{field}</span>
              <button
                onClick={() => toggle("seller", typedField)}
                className={`px-6 py-2 rounded-xl font-semibold shadow ${
                  permissions.seller[typedField]
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {permissions.seller[typedField] ? "Enabled" : "Disabled"}
              </button>
            </div>
          );
        })}
      </section>
    </main>
  );
}
