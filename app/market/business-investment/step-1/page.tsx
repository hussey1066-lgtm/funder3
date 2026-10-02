import Link from "next/link";

export default function BusinessInvestmentStep1() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Marketplace - Businesses Needing Investment</h1>
      <p className="mb-8">Do you want to Invest or List your Business?</p>

      <div className="flex gap-6">
        <Link href="/market/business-investment" className="px-6 py-4 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition">
          Invest (Buy)
        </Link>
        <Link href="/applications/business-investment/step-1" className="px-6 py-4 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 transition">
          List Business (Sell)
        </Link>
      </div>
    </main>
  );
}
