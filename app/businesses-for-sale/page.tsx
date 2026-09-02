


export default function Page() {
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
      <h1 className="text-4xl font-bold">Businesses for Sale</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {listings.map((l) => (
          <a
            key={l.id}
            href={`/businesses-for-sale/${l.id}`}
            className="border rounded-lg shadow-sm hover:shadow-md transition overflow-hidden bg-white"
          >
            <img
              src={l.image}
              className="w-full h-48 object-cover"
            />

            <div className="p-4 flex flex-col gap-2">
              <h2 className="text-xl font-semibold">{l.title}</h2>
              <p className="text-gray-700">€{l.price.toLocaleString()}</p>
              <p className="text-sm text-gray-500">{l.location}</p>
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
