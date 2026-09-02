


export default function SellerSupportDocumentsHelp() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Documents & NDA Help</h1>
        <p className="text-gray-600 text-lg mt-2">
          Learn how to upload documents, restrict access, require NDAs, and troubleshoot document issues.
        </p>
      </section>

      {/* Uploading Documents */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Uploading Documents</h2>

        <p className="text-gray-700">
          Documents help buyers evaluate your opportunity and increase trust. You can upload files directly from your listing editor.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Go to <strong>Seller Dashboard → My Listings → Edit</strong>.</li>
          <li>Upload PDFs, images, or spreadsheets.</li>
          <li>Use clear filenames (e.g., “2024 Financials.pdf”).</li>
          <li>Ensure documents are accurate and up‑to‑date.</li>
        </ul>
      </section>

      {/* NDA Restricted Documents */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">NDA‑Restricted Documents</h2>

        <p className="text-gray-700">
          Sensitive documents can be restricted behind an NDA. Buyers must sign the NDA before accessing these files.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Financials with detailed breakdowns</li>
          <li>Customer or supplier contracts</li>
          <li>Staff employment agreements</li>
          <li>Operational manuals or proprietary data</li>
        </ul>

        <p className="text-gray-700">
          Mark any document as <strong>NDA Required</strong> when uploading it.
        </p>
      </section>

      {/* Buyer Access Rules */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">How Buyers Access Your Documents</h2>

        <p className="text-gray-700">
          Buyers can view documents depending on your access settings:
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li><strong>Public documents:</strong> Visible to all buyers.</li>
          <li><strong>NDA‑restricted documents:</strong> Visible only after NDA approval.</li>
          <li><strong>Verification‑restricted documents:</strong> Require identity or proof‑of‑funds verification.</li>
        </ul>

        <p className="text-gray-700">
          You control access to every document individually.
        </p>
      </section>

      {/* Verification Requirements */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Verification Requirements</h2>

        <p className="text-gray-700">
          For high‑value or sensitive listings, you may require buyers to verify themselves before accessing documents.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Identity verification</li>
          <li>Proof of funds</li>
          <li>Business background or acquisition experience</li>
        </ul>

        <p className="text-gray-700">
          Verification helps ensure documents are shared only with serious buyers.
        </p>
      </section>

      {/* Troubleshooting Document Issues */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Troubleshooting Document Issues</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>Document not uploading:</strong>  
            Try a smaller file size or a different browser.
          </li>
          <li>
            <strong>Buyers can't access documents:</strong>  
            Check if NDA or verification is required.
          </li>
          <li>
            <strong>File corrupted:</strong>  
            Re‑upload the file or convert it to PDF.
          </li>
          <li>
            <strong>Document missing:</strong>  
            Ensure it wasn’t removed during listing edits.
          </li>
        </ul>
      </section>

      {/* Best Practices */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Best Practices</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Upload clear, organized documents.</li>
          <li>Use NDA restrictions for sensitive information.</li>
          <li>Respond quickly to buyer document requests.</li>
          <li>Keep financials updated to increase buyer trust.</li>
        </ul>
      </section>

      {/* Contact Support */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Need More Help?</h2>

        <p className="text-gray-700">
          Our support team can assist with document uploads, NDA settings, or verification issues.
        </p>

        <a
          href="/seller/support/contact"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl"
        >
          Contact Support
        </a>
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
