


import { useParams } from "next/navigation";

export default function DocumentPage() {
  const params = useParams();
  const docId = params.docId as string;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Document Viewer</h1>

      <p className="text-gray-700">
        Document ID: <strong>{docId}</strong>
      </p>
    </div>
  );
}
