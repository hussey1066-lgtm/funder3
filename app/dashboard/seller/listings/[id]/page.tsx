


export default function Page({ params }) {
  const { id } = params;

  // Demo seller listings
  const listings = {
    "1": {
      title: "Coffee Shop",
      price: 90000,
      location: "Murcia",
      description:
        "A profitable coffee shop located in a high‑traffic area. Strong daily footfall and loyal customer base.",
      revenue: 180000,
      profit: 45000,
      image: "https://via.placeholder.com/800x500",
    },
    "2": {
      title: "Retail Store",
      price: 120000,
      location: "Alicante",
      description:
        "Established retail store with consistent monthly revenue. Located in a busy commercial district.",
      revenue: 240000,
      profit: 60000,
      image: "https://via.placeholder.com/800x500",
    },
    "3": {
      title: "Gym",
      price: 75000,
      location: "Valencia",
      description:
        "Fully equipped gym with active memberships. Great location and strong recurring revenue.",
      revenue: 150000,
      profit: 30000,
      image: "https://via.placeholder.com/800x500",
    },
  };

  const listing = listings[id];

  if (!listing) {
    return (
      <main className="max-w-4xl mx-auto p-10">
        <h1 className="text-3xl font-bold">Listing Not Found</h1>
        <p className="text-gray-600 mt-4">
          The listing you're looking for does not exist.
        </p>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto p-8 space-y-12">

      {/* IMAGE */}
      <img
        src={listing.image}
        className="w-full h-80 object-cover rounded-xl shadow"
      />

      {/* TITLE + PRICE */}
      <section className="space-y-4">
        <h1 className="text-4xl font-bold">{listing.title}</h1>
        <p className="text-2xl text-blue-600 font-semibold">
          €{listing.price.toLocaleString()}
        </p>
        <p className="text-gray-600 text-lg">{listing.location}</p>
      </section>

      {/* FINANCIALS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 border rounded-xl bg-gray-50 shadow-sm">
          <h2 className="text-xl font-semibold">Annual Revenue</h2>
          <p className="text-gray-700 text-lg">
            €{listing.revenue.toLocaleString()}
          </p>
        </div>

        <div className="p-6 border rounded-xl bg-gray-50 shadow-sm">
          <h2 className="text-xl font-semibold">Annual Profit</h2>
          <p className="text-gray-700 text-lg">
            €{listing.profit.toLocaleString()}
          </p>
        </div>
      </section>

      {/* DESCRIPTION */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">About this Business</h2>
        <p className="text-gray-700 text-lg">{listing.description}</p>
      </section>

      {/* CTA BUTTONS */}
      <section className="flex gap-6 pt-6">
        <a
          href={`/dashboard/seller/listings/${id}/edit`}
          className="px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-blue-700 transition"
        >
          Edit Listing
        </a>

        <a
          href={`/dashboard/seller/listings/${id}/preview`}
          className="px-10 py-4 bg-gray-200 text-gray-800 text-lg font-semibold rounded-lg shadow hover:bg-gray-300 transition"
        >
          Preview as Buyer
        </a>
      </section>

    </main>
  );
}
