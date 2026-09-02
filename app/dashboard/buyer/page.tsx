


export default function BuyerDashboard() {
  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-16">

      {/* HEADER */}
      <header className="space-y-4">
        <h1 className="text-4xl font-bold">Buyer Dashboard</h1>
        <p className="text-gray-600 text-lg">
          Your buyer overview and acquisition activity.
        </p>
      </header>

      {/* ACTIONS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <a
          href="/businesses-for-sale"
          className="p-8 border rounded-xl shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-xl font-semibold mb-2">Browse Businesses</h2>
          <p className="text-gray-700">Explore opportunities available for acquisition.</p>
        </a>

        <a
          href="/applications/buyer/step-1"
          className="p-8 border rounded-xl shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-xl font-semibold mb-2">Complete Buyer Profile</h2>
          <p className="text-gray-700">Finish your acquisition setup.</p>
        </a>

        <a
          href="/buyer/messages"
          className="p-8 border rounded-xl shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-xl font-semibold mb-2">Messages</h2>
          <p className="text-gray-700">View conversations with sellers.</p>
        </a>

      </section>

      {/* STATUS */}
      <section className="p-8 border rounded-xl bg-gray-50 shadow-sm">
        <h2 className="text-2xl font-bold mb-4">Buyer Status</h2>

        <ul className="space-y-3 text-gray-700">
          <li>• Profile: <span className="font-semibold">Incomplete</span></li>
          <li>• Verification: <span className="font-semibold">Pending</span></li>
          <li>• Matches: <span className="font-semibold">0</span></li>
          <li>• Messages: <span className="font-semibold">0</span></li>
        </ul>
      </section>

    </main>
  );
}
