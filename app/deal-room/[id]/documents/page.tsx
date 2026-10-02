


import Link from "next/link";

export default function DealRoomDocumentsPage({ params }: any) {
  const { id } = params;

  // Demo-mode documents (replace with API later)
  const documents = [
    {
      id: "financial-summary",
      name: "Financial Summary.xlsx",
      type: "Spreadsheet",
      uploadedBy: "Seller",
      uploadedAt: "2026-07-21 09:01",
    },
    {
      id: "lease-agreement",
      name: "Lease Agreement.pdf",
      type: "PDF Document",
      uploadedBy: "Seller",
      uploadedAt: "2026-07-23 16:45",
    },
    {
      id: "business-overview",
      name: "Business Overview.pdf",
      type: "PDF Document",
      uploadedBy: "Seller",
      uploadedAt: "2026-07-21 08:30",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Documents</h1>
        <p className="text-gray-600 text-lg">
          All documents shared in this deal room.
        </p>
      </header>

      {/* DOCUMENT LIST */}
      <section className="space-y-6">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="p-6 border rounded-xl bg-white shadow-sm space-y-3"
          >
            <h2 className="text-xl font-semibold">{doc.name}</h2>

            <p className="text-gray-700">
              <strong>Type:</strong> {doc.type}
            </p>

            <p className="text-gray-700">
              <strong>Uploaded By:</strong> {doc.uploadedBy}
            </p>

            <p className="text-gray-700">
              <strong>Uploaded At:</strong> {doc.uploadedAt}
            </p>

            <Link
              href={`/deal-room/${id}/documents/${doc.id}`}
              className="inline-block mt-4 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium"
            >
              View Document
            </Link>
          </div>
        ))}
      </section>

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
