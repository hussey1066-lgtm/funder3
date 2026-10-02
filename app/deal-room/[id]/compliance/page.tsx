"use client";

export default function DealRoomComplianceCenter({ params }: any) {
  const { id } = params;

  // Demo-mode compliance data (replace with API later)
  const complianceItems = [
    { category: "KYC", status: "Complete" },
    { category: "AML", status: "Pending" },
    { category: "GDPR", status: "Complete" },
    { category: "SEC Filing", status: "Pending" },
  ];

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Compliance Center</h1>
        <p className="text-gray-600 text-lg">
          Compliance overview for deal room {id}.
        </p>
      </header>

      {/* COMPLIANCE LIST */}
      <section className="space-y-6">
        {complianceItems.map((item, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl bg-white shadow-sm flex justify-between items-center"
          >
            <span className="text-lg font-semibold">{item.category}</span>
            <span
              className={`px-3 py-1 text-sm rounded-full ${
                item.status === "Complete"
                  ? "bg-green-600 text-white"
                  : "bg-gray-300 text-gray-800"
              }`}
            >
              {item.status}
            </span>
          </div>
        ))}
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
