"use client";
"use client";



import { useState } from "react";

export default function Marketplace() {
  const [search, setSearch] = useState("");

  const listings = [
    {
      id: "cafe-madrid",
      name: "Café Madrid",
      price: 250000,
      location: "London",
      revenue: "£42,500/mo",
      image: "/images/cafe.jpg",
    },
    {
      id: "fresh-bites",
      name: "Fresh Bites Deli",
      price: 180000,
      location: "Manchester",
      revenue: "£31,200/mo",
      image: "/images/deli.jpg",
    },
    {
      id: "tech-hub",
      name: "Tech Hub Repairs",
      price: 320000,
      location: "Birmingham",
      revenue: "£55,000/mo",
      image: "/images/tech.jpg",
    },
  ];

  const filtered = listings.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="max-w-7xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-4 text-center">
        <h1 className="text-5xl font-bold">Funder Marketplace</h1>
        <p className="text-gray-600 text-lg">
          Browse businesses for sale and open a deal room instantly.
        </p>
      </header>

      {/* SEARCH */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <input
          className="w-full border rounded-xl p-4 text-lg"
          placeholder="Search businesses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      {/* LISTINGS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {filtered.map((l) => (
          <div
            key={l.id}
            className="border rounded-xl bg-white shadow overflow-hidden"
          >
            <div className="h-48 bg-gray-200"></div>

            <div className="p-6 space-y-3">
              <h2 className="text-2xl font-bold">{l.name}</h2>
              <p className="text-gray-700">{l.location}</p>
              <p className="text-gray-800 font-semibold">
                £{l.price.toLocaleString()}
              </p>
              <p className="text-gray-600 text-sm">
                Revenue: {l.revenue}
              </p>

              <a
                href={`/deal-room/${l.id}/dashboard`}
                className="block mt-4 px-6 py-3 bg-blue-600 text-white rounded-xl text-center font-semibold hover:bg-blue-700 transition"
              >
                Open Deal Room
              </a>
            </div>
          </div>
        ))}
      </section>

      {/* SELLER CTA */}
      <section className="p-10 border rounded-xl bg-white shadow text-center space-y-6">
        <h2 className="text-3xl font-bold">List Your Business</h2>
        <p className="text-gray-700">
          Create a listing and let buyers open deal rooms instantly.
        </p>

        <a
          href="/marketplace/list-business"
          className="px-10 py-4 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition inline-block"
        >
          Create Listing
        </a>
      </section>
    </main>
  );
}
