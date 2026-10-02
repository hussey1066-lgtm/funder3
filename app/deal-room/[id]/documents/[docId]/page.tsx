


export default function DealRoomDocumentViewer({ params }: any) {
  const {id, docId } = params;

  // Demo documents
  const documents = {
    "financial-summary": {
      name: "Financial Summary.xlsx",
      type: "Spreadsheet",
      uploadedBy: "Seller",
      uploadedAt: "2026-07-21 09:01",
      preview:
        "https://via.placeholder.com/900x600?text=Financial+Summary+Preview",
    },
    "lease-agreement": {
      name: "Lease Agreement.pdf",
      type: "PDF Document",
      uploadedBy: "Seller",
      uploadedAt: "2026-07-23 16:45",
      preview:
        "https://via.placeholder.com/900x600?text=Lease+Agreement+Preview",
    },
    "business-overview": {
      name: "Business Overview.pdf",
      type: "PDF Document",
      uploadedBy: "Seller",
      uploadedAt: "2026-07-21 08:30",
      preview:
        "https://via.placeholder.com/900x600?text=Business+Overview+Preview",
    },
  };

const doc = documents[docId as keyof typeof documents];

  if (!doc) {
    return (
      <main className="max-w-4xl mx-auto p-10">
        <h1 className="text-3xl font-bold">Document Not Found</h1>
        <p className="text-gray-600 mt-4">
          This document does not exist in demo mode.
        </p>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-16">

      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Document Viewer</h1>
        <p className="text-gray-600 text-lg">
          Document viewer for this deal room (demo mode).
        </p>
      </header>

      {/* DOCUMENT INFO */}
      <section className="p-8 border rounded-xl bg-gray-50 shadow-sm space-y-4">
        <h2 className="text-2xl font-bold">{doc.name}</h2>

        <p className="text-gray-700">
          <span className="font-semibold">Type:</span> {doc.type}
        </p>

        <p className="text-gray-700">
          <span className="font-semibold">Uploaded By:</span> {doc.uploadedBy}
        </p>

        <p className="text-gray-700">
          <span className="font-semibold">Uploaded At:</span> {doc.uploadedAt}
        </p>

        <p className="text-gray-500 text-sm">
          Demo mode — no real file download available.
        </p>
      </section>

      {/* DOCUMENT PREVIEW */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Preview</h2>

        <img
          src={doc.preview}
          className="w-full rounded-xl border shadow"
        />
      </section>

      {/* ACTIONS */}
      <section className="flex gap-6 pt-6">
        <button
          onClick={() => alert("Demo mode: Document opened!")}
          className="px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-blue-700 transition"
        >
          Open Document (Demo)
        </button>

        <a
          href={`/deal-room/${id}`}
          className="px-10 py-4 bg-gray-200 text-gray-800 text-lg font-semibold rounded-lg shadow hover:bg-gray-300 transition"
        >
          Back to Deal Room
        </a>
      </section>

    </main>
  );
}
