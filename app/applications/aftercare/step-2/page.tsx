import Link from "next/link";

export default function AftercareListerStep2() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Offer Aftercare Service - Step 2</h1>
      <p className="mb-4">Define your pricing and terms.</p>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Pricing (e.g. hourly, monthly)"
          className="border p-2 w-full"
        />
        <textarea
          placeholder="Terms of Service"
          className="border p-2 w-full"
        />

        <Link
          href="/applications/aftercare/step-3"
          className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 inline-block"
        >
          Next Step
        </Link>
      </form>
    </main>
  );
}
