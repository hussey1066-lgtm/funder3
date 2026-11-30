export default function SellerDashboard() {
  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-16">

      <header className="space-y-4">
        <h1 className="text-4xl font-bold">
          Seller Dashboard
        </h1>

        <p className="text-gray-600 text-lg">
          Your seller overview and listing activity.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <a
          href="/dashboard/seller/listings"
          className="p-8 border rounded-xl shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-xl font-semibold mb-2">
            Your Listings
          </h2>

          <p className="text-gray-700">
            Manage your active listings.
          </p>
        </a>

        <a
          href="/dashboard/seller/listings/new"
          className="p-8 border rounded-xl shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-xl font-semibold mb-2">
            Create New Listing
          </h2>

          <p className="text-gray-700">
            Add a new listing.
          </p>
        </a>

        <a
          href="/seller/messages"
          className="p-8 border rounded-xl shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-xl font-semibold mb-2">
            Messages
          </h2>

          <p className="text-gray-700">
            View conversations with buyers.
          </p>
        </a>

      </section>

      <section className="p-8 border rounded-xl bg-gray-50 shadow-sm">

        <h2 className="text-2xl font-bold mb-4">
          Seller Status
        </h2>

        <ul className="space-y-3 text-gray-700">
          <li>• Listings: <strong>3 active</strong></li>
          <li>• Enquiries: <strong>5 new</strong></li>
          <li>• Messages: <strong>2 unread</strong></li>
          <li>• Profile: <strong>Complete</strong></li>
        </ul>

      </section>

    </main>
  );
}
