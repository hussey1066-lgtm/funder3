


export default function Page({ params }) {
  const { id } = params;

  // Demo listings (same IDs as your grid)
  const listings = {
    "1": {
      title: "Coffee Shop",
      price: 90000,
      location: "Murcia",
      description:
        "A profitable coffee shop located in a high‑traffic area. Strong daily footfall and loyal customer base.",
      image: "https://via.placeholder.com/800x500",
    },
    "2": {
      title: "Retail Store",
      price: 120000,
      location: "Alicante",
      description:
        "Established retail store with consistent monthly revenue. Located in a busy commercial district.",
      image: "https://via.placeholder.com/800x500",
    },
    "3": {
      title: "Gym",
      price: 75000,
      location: "Valencia",
      description:
        "Fully equipped gym with active memberships. Great location and strong recurring revenue.",
      image: "https://via.placeholder.com/800x500",
    },
  };

  const business = listings[id];

  if (!business) {
    return (
      <main className="max-w-4xl mx-auto p-10">
        <h1 className="text-3xl font-bold">Business Not Found</h1>
        <p className="text-gray-600 mt-4">
          The business you're looking for does not exist.
        </p>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto p-8 space-y-12">
      {/* IMAGE */}
      <img
        src={business.image}
        className="w-full h-80 object-cover rounded-xl shadow"
      />

      {/* TITLE + PRICE */}
      <section className="space-y-4">
        <h1 className="text-4xl font-bold">{business.title}</h1>
        <p className="text-2xl text-blue-600 font-semibold">
          €{business.price.toLocaleString()}
        </p>
        <p className="text-gray-600 text-lg">{business.location}</p>
      </section>

      {/* DESCRIPTION */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">About this Business</h2>
        <p className="text-gray-700 text-lg">{business.description}</p>
      </section>

      {/* CTA BUTTONS */}
      <section className="flex gap-6 pt-6">
        <a
          href="/applications/buyer/step-1"
          className="px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-blue-700 transition"
        >
          Start Buying
        </a>

        <a
          href="/public/contact-seller"
          className="px-10 py-4 bg-gray-200 text-gray-800 text-lg font-semibold rounded-lg shadow hover:bg-gray-300 transition"
        >
          Contact Seller
        </a>
      </section>
    </main>
  );
}
