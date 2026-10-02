"use client";

import { useState } from "react";

export default function DealRoomContinuityDashboard({ params }: any) {
  const { id } = params;

  // Demo continuity data (replace with API later)
  const continuity = {
    backupPlan: "Daily backups to secure cloud storage",
    disasterRecovery: "Failover servers in EU and US regions",
    compliance: "ISO 27001 certified processes",
  };

  const [data, setData] = useState(continuity);

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Continuity Dashboard</h1>
        <p className="text-gray-600 text-lg">
          Continuity overview for deal room {id}.
        </p>
      </header>

      {/* CONTINUITY DETAILS */}
      <section className="space-y-6">
        <div className="p-6 border rounded-xl bg-white shadow-sm">
          <h2 className="text-xl font-semibold">Backup Plan</h2>
          <p className="text-gray-800">{data.backupPlan}</p>
        </div>
        <div className="p-6 border rounded-xl bg-white shadow-sm">
          <h2 className="text-xl font-semibold">Disaster Recovery</h2>
          <p className="text-gray-800">{data.disasterRecovery}</p>
        </div>
        <div className="p-6 border rounded-xl bg-white shadow-sm">
          <h2 className="text-xl font-semibold">Compliance</h2>
          <p className="text-gray-800">{data.compliance}</p>
        </div>
      </section>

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
