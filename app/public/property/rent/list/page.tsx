export default function ListPropertyForRentPage() {
  return (
    <main className="max-w-5xl mx-auto py-20 px-6 grid grid-cols-1 md:grid-cols-2 gap-16">

      {/* LEFT SIDE — TITLE + INTRO */}
      <section className="space-y-6">
        <h1 className="text-4xl font-bold">List a Property for Rent</h1>
        <p className="text-gray-600 text-lg">
          Create a rental listing and connect with renters searching for homes or commercial spaces.
        </p>
      </section>

      {/* RIGHT SIDE — OPTIONS */}
      <section className="space-y-8">

        {/* LIST RESIDENTIAL RENTAL */}
        <a
          href="/public-pages/property/rent/list/residential"
          className="block p-8 rounded-xl border border-gray-200 shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-2xl font-semibold">List a Residential Property</h2>
          <p className="text-gray-700 mt-3">
            Houses, apartments, shared accommodation and long‑term residential rentals.
          </p>
        </a>

        {/* LIST COMMERCIAL RENTAL */}
        <a
          href="/public-pages/property/rent/list/commercial"
          className="block p-8 rounded-xl border border-gray-200 shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-2xl font-semibold">List a Commercial Property</h2>
          <p className="text-gray-700 mt-3">
            Retail units, offices, warehouses and industrial spaces available for rent.
          </p>
        </a>

        {/* AGENT SUPPORT */}
        <a
          href="/agents"
          className="block p-8 rounded-xl border border-gray-200 shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-2xl font-semibold">Need an Agent?</h2>
          <p className="text-gray-700 mt-3">
            Connect with verified property agents to help manage your rental listing.
          </p>
        </a>

      </section>

    </main>
  );
}
