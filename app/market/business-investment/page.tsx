import Link from "next/link";

export default function BusinessInvestmentGrid() {
  const dummyBusinesses = [
    { id: 1, name: "TechStart Murcia", need: "€200,000 investment", sector: "Technology" },
    { id: 2, name: "GreenFoods Valencia", need: "€500,000 investment", sector: "Food & Agriculture" },
  ];

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Businesses Needing Investment</h1>
      <p className="mb-8">Browse businesses currently seeking investors:</p>
      <div className="grid gap-6">
        {dummyBusinesses.map((biz) => (
          <div key={biz.id} className="border rounded-lg p-4 shadow-sm">
            <h2 className="text-xl font-semibold">{biz.name}</h2>
            <p>Sector: {biz.sector}</p>
            <p>Need: {biz.need}</p>
            <Link
              href={`/market/business-investment/${biz.id}`}
              className="mt-2 inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              View More
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
