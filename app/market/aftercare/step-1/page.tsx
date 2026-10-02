import Link from "next/link";

export default function AftercareStep1() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Marketplace - Aftercare</h1>
      <p className="mb-8">Do you want to Buy or Sell/List?</p>

      <div className="flex gap-6">
        <Link href="/market/aftercare" className="px-6 py-4 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition">
          Buy
        </Link>
        <Link href="/applications/aftercare/step-1" className="px-6 py-4 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 transition">
          Sell / List
        </Link>
      </div>
    </main>
  );
}
