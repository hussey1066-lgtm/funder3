import Link from "next/link";

export default function ProfessionalServicesGrid() {
  const dummyServices = [
    { id: 1, name: "Murcia Legal Advisors", specialty: "Corporate Law", terms: "Hourly billing" },
    { id: 2, name: "Valencia Insurance Brokers", specialty: "Property Insurance", terms: "Commission based" },
    { id: 3, name: "Alicante Valuers", specialty: "Property Valuation", terms: "Fixed fee per report" },
  ];

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Professional Services</h1>
      <p className="mb-8">Browse professional services available for hire:</p>
      <div className="grid gap-6">
        {dummyServices.map((svc) => (
          <div key={svc.id} className="border rounded-lg p-4 shadow-sm">
            <h2 className="text-xl font-semibold">{svc.name}</h2>
            <p>Specialty: {svc.specialty}</p>
            <p>Terms: {svc.terms}</p>
            <Link
              href={`/market/professional-services/${svc.id}`}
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
