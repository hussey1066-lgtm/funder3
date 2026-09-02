"use client";
"use client";



import { useState } from "react";

export default function BuyerMatchEngine() {
  const [buyer, setBuyer] = useState({
    budget: "",
    location: "",
    sector: "",
    risk: "",
  });

  const listings = [
    {
      id: "cafe-madrid",
      name: "Café Madrid",
      price: 250000,
      location: "London",
      sector: "Hospitality",
      risk: "Low",
      revenue: "£42,500/mo",
    },
    {
      id: "fresh-bites",
      name: "Fresh Bites Deli",
      price: 180000,
      location: "Manchester",
      sector: "Food",
      risk: "Medium",
      revenue: "£31,200/mo",
    },
    {
      id: "tech-hub",
      name: "Tech Hub Repairs",
      price: 320000,
      location: "Birmingham",
      sector: "Technology",
      risk: "Low",
      revenue: "£55,000/mo",
    },
  ];

  function scoreMatch(listing) {
    let score = 0;

    if (buyer.budget && Number(buyer.budget) >= listing.price) score += 30;
    if (buyer.location && buyer.location === listing.location) score += 25;
    if (buyer.sector && buyer.sector === listing.sector) score += 25;
    if (buyer.risk && buyer.risk === listing.risk) score += 20;

    return score;
  }

  const matches = listings
    .map((l) => ({ ...l, score: scoreMatch(l) }))
    .sort((a, b) => b.score - a.score);

  return (
    <main className="max-w-7xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-4 text-center">
        <h1 className="text-5xl font-bold">Buyer Match Engine</h1>
        <p className="text-gray-600 text-lg">
          AI‑powered matching between buyers and marketplace listings.
        </p>
      </header>

      {/* BUYER PROFILE */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Your Buyer Profile</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            className="border rounded-xl p-4 text-lg"
            placeholder="Budget (£)"
            value={buyer.budget}
            onChange={(e) =>
              setBuyer({ ...buyer, budget: e.target.value })
            }
          />

          <input
            className="border rounded-xl p-4 text-lg"
            placeholder="Preferred Location"
            value={buyer.location}
            onChange={(e) =>
              setBuyer({ ...buyer, location: e.target.value })
            }
          />

          <input
            className="border rounded-xl p-4 text-lg"
            placeholder="Preferred Sector"
            value={buyer.sector}
            onChange={(e) =>
              setBuyer({ ...buyer, sector: e.target.value })
            }
          />

          <select
            className="border rounded-xl p-4 text-lg"
            value={buyer.risk}
            onChange={(e) =>
              setBuyer({ ...buyer, risk: e.target.value })
            }
          >
            <option value="">Risk Preference</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
      </section>

      {/* MATCH RESULTS */}
      <section className="space-y-10">
        <h2 className="text-2xl font-bold">Matched Businesses</h2>

        {matches.map((m) => (
          <div
            key={m.id}
            className="border rounded-xl bg-white shadow p-8 space-y-4"
          >
            <div className="flex justify-between">
              <h3 className="text-3xl font-bold">{m.name}</h3>
              <span className="text-3xl font-bold text-blue-600">
                {m.score}%
              </span>
            </div>

            <p className="text-gray-700">{m.location}</p>
            <p className="text-gray-700">Sector: {m.sector}</p>
            <p className="text-gray-700">Risk: {m.risk}</p>
            <p className="text-gray-800 font-semibold">
              £{m.price.toLocaleString()}
            </p>
            <p className="text-gray-600 text-sm">
              Revenue: {m.revenue}
            </p>

            <a
              href={`/deal-room/${m.id}/dashboard`}
              className="block mt-4 px-6 py-3 bg-blue-600 text-white rounded-xl text-center font-semibold hover:bg-blue-700 transition"
            >
              Open Deal Room
            </a>
          </div>
        ))}
      </section>

      {/* AI SUMMARY */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">AI Match Summary</h2>
        <p className="text-gray-800 text-lg leading-relaxed">
          Based on your buyer profile, Café Madrid and Tech Hub Repairs show the
          strongest alignment. Budget fit, sector alignment, and risk preference
          significantly influence match scoring. You can refine your profile to
          adjust recommendations.
        </p>
      </section>

      {/* BACK */}
      <a
        href="/marketplace"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Marketplace
      </a>
    </main>
  );
}
