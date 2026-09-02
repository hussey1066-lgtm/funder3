


export default function BuyerSupportListingsHelp() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Listings & Searches Help</h1>
        <p className="text-gray-600 text-lg mt-2">
          Learn how to browse listings, refine searches, save opportunities, and troubleshoot visibility issues.
        </p>
      </section>

      {/* Browsing Listings */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Browsing Listings</h2>

        <p className="text-gray-700">
          Buyers can explore businesses and properties for sale using the main listings page.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Use filters to narrow down by price, location, sector, or size.</li>
          <li>Click any listing to view full details, financials, and seller information.</li>
          <li>Listings update daily as sellers add or modify opportunities.</li>
        </ul>
      </section>

      {/* Saving Listings */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Saving Listings</h2>

        <p className="text-gray-700">
          Saving listings helps you track opportunities you're interested in.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Click the <strong>Save</strong> button on any listing.</li>
          <li>Saved listings appear in your Buyer Dashboard → Saved Listings.</li>
          <li>You can remove saved listings anytime.</li>
        </ul>
      </section>

      {/* Contacting Sellers */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Contacting Sellers</h2>

        <p className="text-gray-700">
          You can message sellers directly from any listing.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Click <strong>Contact Seller</strong> on the listing page.</li>
          <li>Your conversation appears instantly in your messaging inbox.</li>
          <li>Sellers may share documents or request additional information.</li>
        </ul>
      </section>

      {/* Why Listings Disappear */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Why Listings Disappear</h2>

        <p className="text-gray-700">
          If a listing you viewed is no longer available, it may be due to:
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>The seller removed the listing.</li>
          <li>The business or property was sold.</li>
          <li>The listing was flagged for review.</li>
          <li>Your filters may be hiding it — try resetting them.</li>
        </ul>
      </section>

      {/* Troubleshooting Searches */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Troubleshooting Searches</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>No results found:</strong>  
            Try expanding your filters or removing restrictions.
          </li>
          <li>
            <strong>Listings not loading:</strong>  
            Refresh the page or check your internet connection.
          </li>
          <li>
            <strong>Filters not working:</strong>  
            Clear all filters and try again.
          </li>
          <li>
            <strong>Saved listings missing:</strong>  
            They may have been removed or sold by the seller.
          </li>
        </ul>
      </section>

      {/* Contact Support */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Need More Help?</h2>

        <p className="text-gray-700">
          Our support team can assist with listing visibility, search issues, or seller communication problems.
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
