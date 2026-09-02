


export default function SellerSupportListingsHelp() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Listings & Publishing Help</h1>
        <p className="text-gray-600 text-lg mt-2">
          Learn how to create listings, manage visibility, upload documents, and troubleshoot issues.
        </p>
      </section>

      {/* Creating Listings */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Creating a Listing</h2>

        <p className="text-gray-700">
          Sellers can publish businesses or properties for sale directly from the Seller Dashboard.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Go to <strong>Seller Dashboard → Create Listing</strong>.</li>
          <li>Fill in basic details: title, description, price, location.</li>
          <li>Add financials or property specifications.</li>
          <li>Upload images and documents to improve buyer interest.</li>
          <li>Publish the listing to make it visible to buyers.</li>
        </ul>
      </section>

      {/* Editing Listings */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Editing a Listing</h2>

        <p className="text-gray-700">
          You can update listing details anytime, even after publishing.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Go to <strong>Seller Dashboard → My Listings</strong>.</li>
          <li>Select the listing you want to edit.</li>
          <li>Update price, description, images, or documents.</li>
          <li>Changes appear instantly for buyers.</li>
        </ul>
      </section>

      {/* Removing Listings */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Removing a Listing</h2>

        <p className="text-gray-700">
          If your business or property is sold or no longer available, you can remove the listing.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Go to <strong>My Listings</strong>.</li>
          <li>Select <strong>Remove Listing</strong>.</li>
          <li>The listing will no longer appear to buyers.</li>
        </ul>
      </section>

      {/* Listing Visibility */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Listing Visibility</h2>

        <p className="text-gray-700">
          If buyers cannot see your listing, it may be due to:
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Your listing is still in draft mode.</li>
          <li>Missing required fields (price, location, description).</li>
          <li>Document verification required for sensitive listings.</li>
          <li>Your listing was flagged for review.</li>
        </ul>
      </section>

      {/* Uploading Documents */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Uploading Documents</h2>

        <p className="text-gray-700">
          Documents help buyers evaluate your opportunity and increase trust.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Upload financials, tax filings, contracts, or proof of ownership.</li>
          <li>Mark sensitive documents as <strong>NDA Required</strong>.</li>
          <li>Buyers must complete verification before accessing restricted files.</li>
        </ul>
      </section>

      {/* Troubleshooting */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Troubleshooting Listing Issues</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>Images not uploading:</strong>  
            Try smaller file sizes or a different browser.
          </li>
          <li>
            <strong>Listing not appearing:</strong>  
            Ensure it’s published and not in draft mode.
          </li>
          <li>
            <strong>Buyers not contacting me:</strong>  
            Add more details or documents to increase engagement.
          </li>
          <li>
            <strong>Listing flagged:</strong>  
            Support may review listings that violate guidelines.
          </li>
        </ul>
      </section>

      {/* Contact Support */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Need More Help?</h2>

        <p className="text-gray-700">
          Our support team can assist with listing visibility, document issues, or publishing problems.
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
