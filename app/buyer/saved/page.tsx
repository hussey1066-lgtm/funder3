


export default function BuyerSavedListings() {
  const saved = [
    {
      id: 1,
      title: "Coffee Shop",
      price: "€120,000",
      location: "Murcia",
      lastUpdated: "2 days ago",
      link: "/businesses-for-sale/1",
    },
    {
      id: 2,
      title: "Retail Store",
      price: "€85,000",
      location: "Alicante",
      lastUpdated: "Yesterday",
      link: "/businesses-for-sale/2",
    },
    {
      id: 3,
      title: "Gym",
      price: "€200,000",
      location: "Valencia",
      lastUpdated: "3 days ago",
      link: "/businesses-for-sale/3",
    },
  ];

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-12">
      <h1 className="text-4xl font-bold">Saved Listings</h1>
      <p className="text-gray-600 text-lg">
        Businesses and properties you've saved for later review.
      </p>

      <div className="space-y-6">
        {saved.map((s) => (
          <div
            key={s.id}
            className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-2xl font-semibold">{s.title}</h2>

            <p className="text-gray-700 mt-2">
              <strong>Price:</strong> {s.price}
            </p>

            <p className="text-gray-700">
              <strong>Location:</strong> {s.location}
            </p>

            <p className="text-gray-500 text-sm mt-2">
              Last updated: {s.lastUpdated}
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href={s.link}
                className="px-5 py-2 bg-blue-600 text-white rounded-lg"
              >
                View Listing
              </a>

              <button className="px-5 py-2 border rounded-lg">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <a
        href="/buyer/dashboard"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Dashboard
      </a>
    </main>
  );
}
