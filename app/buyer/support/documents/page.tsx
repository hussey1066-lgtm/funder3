


export default function BuyerSupportDocumentsHelp() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Documents & Due Diligence Help</h1>
        <p className="text-gray-600 text-lg mt-2">
          Learn how document access works, why some files require verification, and how to troubleshoot issues.
        </p>
      </section>

      {/* Document Types */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Types of Documents Sellers Provide</h2>

        <p className="text-gray-700">
          Sellers may upload documents to help buyers evaluate the opportunity. These can include:
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Financial statements</li>
          <li>Tax filings</li>
          <li>Proof of ownership</li>
          <li>Lease agreements</li>
          <li>Staff or supplier contracts</li>
          <li>Business plans or operational summaries</li>
        </ul>
      </section>

      {/* NDA Restricted Documents */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">NDA‑Restricted Documents</h2>

        <p className="text-gray-700">
          Some documents contain sensitive information and are only available after signing an NDA.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Financials with detailed breakdowns</li>
          <li>Customer or supplier contracts</li>
          <li>Staff employment agreements</li>
          <li>Operational manuals or proprietary data</li>
        </ul>

        <p className="text-gray-700">
          If a document is marked “NDA Required,” you must complete the verification or NDA process before accessing it.
        </p>
      </section>

      {/* Verification Requirements */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Verification Requirements</h2>

        <p className="text-gray-700">
          Some sellers require buyer verification before sharing sensitive documents. This may include:
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Identity verification</li>
          <li>Proof of funds</li>
          <li>Business background or experience</li>
        </ul>

        <p className="text-gray-700">
          Verification helps sellers ensure documents are shared only with serious buyers.
        </p>
      </section>

      {/* Troubleshooting Document Access */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Troubleshooting Document Access</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>Document not opening:</strong>  
            Try refreshing the page or downloading again.
          </li>
          <li>
            <strong>Missing documents:</strong>  
            The seller may have removed or updated them.
          </li>
          <li>
            <strong>NDA required:</strong>  
            Complete the NDA or verification process to unlock access.
          </li>
          <li>
            <strong>File corrupted:</strong>  
            Contact support and include the listing ID.
          </li>
        </ul>
      </section>

      {/* Best Practices */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Best Practices for Reviewing Documents</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Review financials carefully before scheduling a visit.</li>
          <li>Ask sellers for clarification if something is unclear.</li>
          <li>Keep your own notes for comparison across listings.</li>
          <li>Use messaging to request additional documents when needed.</li>
        </ul>
      </section>

      {/* Contact Support */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Need More Help?</h2>

        <p className="text-gray-700">
          Our support team can assist with document access, NDA issues, or verification problems.
        </p>

        <a
          href="/buyer/support/contact"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl"
        >
          Contact Support
        </a>
      </section>

      <a
        href="/buyer/support"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Support Center
      </a>
    </main>
  );
}
