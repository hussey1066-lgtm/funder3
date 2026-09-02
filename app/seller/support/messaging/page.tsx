


export default function SellerSupportMessagingHelp() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Messaging Help</h1>
        <p className="text-gray-600 text-lg mt-2">
          Learn how to respond to buyers, manage conversations, and troubleshoot messaging issues.
        </p>
      </section>

      {/* How Messaging Works */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">How Messaging Works</h2>

        <p className="text-gray-700">
          Sellers can communicate directly with buyers through the messaging inbox.
          Conversations are private, secure, and tied to specific listings.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Buyers contact you from your listing page.</li>
          <li>Messages appear instantly in your Seller Dashboard inbox.</li>
          <li>You can reply anytime from the conversation thread.</li>
          <li>You may request verification before sharing sensitive documents.</li>
        </ul>
      </section>

      {/* Responding to Buyers */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Responding to Buyers</h2>

        <p className="text-gray-700">
          Quick responses increase buyer engagement and improve your listing’s visibility.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Open your inbox from the Seller Dashboard.</li>
          <li>Reply with clear, concise information.</li>
          <li>Share documents when appropriate.</li>
          <li>Ask follow‑up questions to qualify serious buyers.</li>
        </ul>
      </section>

      {/* Verification Requests */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Verification Requests</h2>

        <p className="text-gray-700">
          You can require buyers to verify their identity or provide proof of funds before accessing sensitive documents.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Enable verification for specific documents.</li>
          <li>Buyers must complete verification before access is granted.</li>
          <li>Verification increases trust and reduces low‑quality inquiries.</li>
        </ul>
      </section>

      {/* Sharing Documents */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Sharing Documents</h2>

        <p className="text-gray-700">
          You can share documents directly through the messaging thread or attach them to your listing.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Upload documents from your listing editor.</li>
          <li>Mark sensitive files as <strong>NDA Required</strong>.</li>
          <li>Send additional documents through messaging when requested.</li>
        </ul>
      </section>

      {/* Troubleshooting Messaging Issues */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Troubleshooting Messaging Issues</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>Messages not loading:</strong>  
            Refresh the page or check your internet connection.
          </li>
          <li>
            <strong>Buyers not responding:</strong>  
            Some buyers take time to reply or may be reviewing documents.
          </li>
          <li>
            <strong>Can’t send messages:</strong>  
            Ensure your seller profile is fully completed.
          </li>
          <li>
            <strong>Missing conversations:</strong>  
            The buyer may have deleted the thread or withdrawn interest.
          </li>
        </ul>
      </section>

      {/* Best Practices */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Best Practices</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Respond within 24 hours to maintain buyer interest.</li>
          <li>Be professional and clear in your communication.</li>
          <li>Provide accurate information to avoid misunderstandings.</li>
          <li>Use verification for sensitive or high‑value listings.</li>
        </ul>
      </section>

      {/* Contact Support */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Need More Help?</h2>

        <p className="text-gray-700">
          Our support team can assist with messaging issues, verification problems, or document sharing.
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
