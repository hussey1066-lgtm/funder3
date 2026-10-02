import Link from "next/link";

export default function AftercareGrid() {
  const dummyAftercare = [
    { id: 1, name: "Business Continuity Advisors", specialty: "Post-sale support", terms: "Monthly retainer" },
    { id: 2, name: "Compliance Partners", specialty: "Regulatory filings", terms: "Fixed fee per project" },
    { id: 3, name: "Integration Experts", specialty: "M&A integration", terms: "Hourly billing" },
  ];

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Aftercare Services</h1>
      <p className="mb-8">Browse services available after transactions:</p>
      <div className="grid gap-6">
        {dummyAftercare.map((svc) => (
          <div key={svc.id} className="border rounded-lg p-4 shadow-sm">
            <h2 className="text-xl font-semibold">{svc.name}</h2>
            <p>Specialty: {svc.specialty}</p>
            <p>Terms: {svc.terms}</p>
            <Link
              href={`/market/aftercare/${svc.id}`}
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
