import Link from "next/link";

export default function BusinessInvestmentListerStep1() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">List Your Business - Step 1</h1>
      <p className="mb-4">Tell us about your business.</p>

      <form className="space-y-4">
        <input type="text" placeholder="Business Name" className="border p-2 w-full" />
        <input type="text" placeholder="Sector" className="border p-2 w-full" />
        <textarea placeholder="Brief Description" className="border p-2 w-full" />

        <Link
          href="/applications/business-investment/step-2"
          className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 inline-block"
        >
          Next Step
        </Link>
      </form>
    </main>
  );
}
