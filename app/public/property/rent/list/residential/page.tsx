export default function ResidentialListingPage() {
  return (
    <main className="max-w-5xl mx-auto py-20 px-6 grid grid-cols-1 md:grid-cols-2 gap-16">

      {/* LEFT SIDE — TITLE + INTRO */}
      <section className="space-y-6">
        <h1 className="text-4xl font-bold">List a Residential Property for Rent</h1>
        <p className="text-gray-600 text-lg">
          Create a residential rental listing and connect with renters searching for homes,
          apartments or shared accommodation.
        </p>
      </section>

      {/* RIGHT SIDE — FORM OPTIONS */}
      <section className="space-y-8">

        {/* HOUSES */}
        <a
          href="/public-pages/property/rent/list/residential/houses"
          className="block p-8 rounded-xl border border-gray-200 shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-2xl font-semibold">List a House</h2>
          <p className="text-gray-700 mt-3">
            Detached, semi‑detached, terraced and family homes available for rent.
          </p>
        </a>

        {/* APARTMENTS */}
        <a
          href="/public-pages/property/rent/list/residential/apartments"
          className="block p-8 rounded-xl border border-gray-200 shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-2xl font-semibold">List an Apartment</h2>
          <p className="text-gray-700 mt-3">
            Flats, studios, penthouses and modern apartment rentals.
          </p>
        </a>

        {/* SHARED ACCOMMODATION */}
        <a
          href="/public-pages/property/rent/list/residential/shared"
          className="block p-8 rounded-xl border border-gray-200 shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-2xl font-semibold">List Shared Accommodation</h2>
          <p className="text-gray-700 mt-3">
            Rooms, shared houses and co‑living spaces for renters.
          </p>
        </a>

        {/* AGENT SUPPORT */}
        <a
          href="/agents"
          className="block p-8 rounded-xl border border-gray-200 shadow-sm bg-white hover:shadow-md transition"
        >
          <h2 className="text-2xl font-semibold">Need an Agent?</h2>
          <p className="text-gray-700 mt-3">
            Connect with verified agents to help manage your residential rental listing.
          </p>
        </a>

      </section>

    </main>
  );
}
