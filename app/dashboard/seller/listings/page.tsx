


export default function SellerListingGrid() {
  const listings = [
    {
      id: "1",
      title: "Coffee Shop",
      price: 90000,
      location: "Murcia",
      image: "https://via.placeholder.com/400x300",
    },
    {
      id: "2",
      title: "Retail Store",
      price: 120000,
      location: "Alicante",
      image: "https://via.placeholder.com/400x300",
    },
    {
      id: "3",
      title: "Gym",
      price: 75000,
      location: "Valencia",
      image: "https://via.placeholder.com/400x300",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto p-8 flex flex-col gap-10">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold">Your Listings</h1>
        <p className="text-gray-600 text-lg">
          Your active listings and business opportunities.
        </p>
      </header>

      <a
        href="/dashboard/seller/listings/new"
        className="inline-block px-8 py-4 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
      >
        + Create New Listing
      </a>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {listings.map((l) => (
          <div
            key={l.id}
            className="border rounded-lg shadow-sm bg-white overflow-hidden hover:shadow-md transition"
          >
            <img
              src={l.image}
              className="w-full h-48 object-cover"
            />

            <div className="p-4 flex flex-col gap-2">
              <h2 className="text-xl font-semibold">{l.title}</h2>
              <p className="text-gray-700">€{l.price.toLocaleString()}</p>
              <p className="text-sm text-gray-500">{l.location}</p>

              <div className="flex gap-3 pt-4">
                <a
                  href={`/dashboard/seller/listings/${l.id}`}
                  className="px-4 py-2 bg-gray-200 rounded-lg text-gray-800 hover:bg-gray-300 transition"
                >
                  View
                </a>

                <a
                  href={`/dashboard/seller/listings/${l.id}/edit`}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Edit
                </a>

                <a
                  href={`/dashboard/seller/listings/${l.id}/preview`}
                  className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-900 transition"
                >
                  Preview
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
