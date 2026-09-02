


export default function BuyerSupportGeneralHelp() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">General Help</h1>
        <p className="text-gray-600 text-lg mt-2">
          Find answers to common questions about using Funder as a buyer.
        </p>
      </section>

      {/* Getting Started */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Getting Started</h2>

        <p className="text-gray-700">
          Funder helps buyers discover businesses and properties for acquisition.
          Your dashboard gives you access to saved listings, messages, applications,
          and personalized recommendations.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Create your buyer profile to receive tailored matches.</li>
          <li>Browse listings and save the ones you’re interested in.</li>
          <li>Contact sellers directly through the messaging system.</li>
        </ul>
      </section>

      {/* Navigation Help */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Navigating the Platform</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>Dashboard:</strong> Overview of your activity, saved listings, and messages.
          </li>
          <li>
            <strong>Listings:</strong> Explore businesses and properties for sale.
          </li>
          <li>
            <strong>Messages:</strong> Communicate with sellers securely.
          </li>
          <li>
            <strong>Applications:</strong> Manage your acquisition preferences and requirements.
          </li>
          <li>
            <strong>Settings:</strong> Update account, billing, and security preferences.
          </li>
        </ul>
      </section>

      {/* Common Questions */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Common Questions</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>How do I contact a seller?</strong>  
            Open any listing and click “Contact Seller.”
          </li>
          <li>
            <strong>How do I update my buyer profile?</strong>  
            Go to Buyer Dashboard → Profile.
          </li>
          <li>
            <strong>Why can’t I see financial documents?</strong>  
            Some sellers require verification before sharing sensitive information.
          </li>
          <li>
            <strong>How do recommendations work?</strong>  
            They’re based on your buyer profile and saved listings.
          </li>
        </ul>
      </section>

      {/* Troubleshooting */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Troubleshooting</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>Page not loading:</strong>  
            Refresh or check your internet connection.
          </li>
          <li>
            <strong>Can’t log in:</strong>  
            Reset your password or contact support.
          </li>
          <li>
            <strong>Missing listings:</strong>  
            They may have been sold or removed by the seller.
          </li>
          <li>
            <strong>No recommendations:</strong>  
            Complete your buyer profile to activate matching.
          </li>
        </ul>
      </section>

      {/* Contact Support */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Need More Help?</h2>

        <p className="text-gray-700">
          Our support team can assist with any general questions or issues.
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
