export default function CommercialListingPage() {
  return (
    <main className="max-w-5xl mx-auto py-20 px-6 grid grid-cols-1 md:grid-cols-2 gap-16">

      {/* LEFT SIDE — TITLE + INTRO */}
      <section className="space-y-6">
        <h1 className="text-4xl font-bold">List a Commercial Property for Rent</h1>
        <p className="text-gray-600 text-lg">
          Create a commercial rental listing and connect with businesses searching for retail,
          office, warehouse or industrial space.
        </p>
      </section>

      {/* RIGHT SIDE — OPTIONS */}
      <section className="space-y-8">

        {/* RETAIL UNITS */}
        <a
          href="/public-pages/property/rent/list/commercial/retail"
          className="block p-8 rounded-xl border border-gray-200 shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-2xl font-semibold">List a Retail Unit</h2>
          <p className="text-gray-700 mt-3">
            Shops, storefronts, kiosks and customer‑facing commercial spaces.
          </p>
        </a>

        {/* OFFICE SPACES */}
        <a
          href="/public-pages/property/rent/list/commercial/offices"
          className="block p-8 rounded-xl border border-gray-200 shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-2xl font-semibold">List an Office Space</h2>
          <p className="text-gray-700 mt-3">
            Corporate offices, co‑working spaces and professional work environments.
          </p>
        </a>

        {/* WAREHOUSES */}
        <a
          href="/public-pages/property/rent/list/commercial/warehouse"
          className="block p-8 rounded-xl border border-gray-200 shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-2xl font-semibold">List a Warehouse</h2>
          <p className="text-gray-700 mt-3">
            Storage facilities, logistics hubs and distribution spaces.
          </p>
        </a>

        {/* INDUSTRIAL SPACES */}
        <a
          href="/public-pages/property/rent/list/commercial/industrial"
          className="block p-8 rounded-xl border border-gray-200 shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-2xl font-semibold">List an Industrial Space</h2>
          <p className="text-gray-700 mt-3">
            Manufacturing units, workshops and heavy‑use industrial properties.
          </p>
        </a>

        {/* AGENT SUPPORT */}
        <a
          href="/agents"
          className="block p-8 rounded-xl border border-gray-200 shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-2xl font-semibold">Need an Agent?</h2>
          <p className="text-gray-700 mt-3">
            Connect with verified commercial property agents to help manage your listing.
          </p>
        </a>

      </section>

    </main>
  );
}
