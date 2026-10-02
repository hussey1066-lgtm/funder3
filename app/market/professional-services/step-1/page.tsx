import Link from "next/link";

export default function ProfessionalServicesStep1() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Marketplace - Professional Services</h1>
      <p className="mb-8">Do you want to Hire or Offer Services?</p>

      <div className="flex gap-6">
        <Link href="/market/professional-services" className="px-6 py-4 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition">
          Hire (Buy)
        </Link>
        <Link href="/applications/professional-services/step-1" className="px-6 py-4 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 transition">
          Offer Services (Sell/List)
        </Link>
      </div>
    </main>
  );
}
