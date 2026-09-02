


export default function BuyerSupportMessagingHelp() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Messaging Help</h1>
        <p className="text-gray-600 text-lg mt-2">
          Learn how to contact sellers, manage conversations, and troubleshoot messaging issues.
        </p>
      </section>

      {/* How Messaging Works */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">How Messaging Works</h2>

        <p className="text-gray-700">
          Buyers can message sellers directly from any listing or from the messaging inbox.
          Conversations are private and secure.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Open any listing and click <strong>Contact Seller</strong>.</li>
          <li>Messages appear instantly in your inbox.</li>
          <li>You can reply anytime from the conversation thread.</li>
          <li>Sellers may share documents or request additional information.</li>
        </ul>
      </section>

      {/* Troubleshooting */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Troubleshooting</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>I can't send a message:</strong>  
            Ensure you are logged in and your buyer profile is complete.
          </li>
          <li>
            <strong>Messages aren’t loading:</strong>  
            Refresh the page or check your internet connection.
          </li>
          <li>
            <strong>I don’t see seller replies:</strong>  
            Sellers may take time to respond depending on availability.
          </li>
          <li>
            <strong>I received a verification request:</strong>  
            Some sellers require identity or financial verification before sharing sensitive documents.
          </li>
        </ul>
      </section>

      {/* Best Practices */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Best Practices</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Introduce yourself briefly when contacting a seller.</li>
          <li>Be clear about your interest and what information you need.</li>
          <li>Respond promptly to maintain a smooth conversation.</li>
          <li>Keep communication professional and respectful.</li>
        </ul>
      </section>

      {/* Contact Support */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Need More Help?</h2>

        <p className="text-gray-700">
          If you're experiencing issues with messaging, our support team can assist you.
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
