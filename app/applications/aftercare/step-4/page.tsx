import Link from "next/link";

export default function AftercareListerStep4() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Offer Aftercare Service - Step 4</h1>
      <p className="mb-4">Provide your contact details.</p>

      <form className="space-y-4">
        <input type="text" placeholder="Contact Name" className="border p-2 w-full" />
        <input type="email" placeholder="Email Address" className="border p-2 w-full" />
        <input type="tel" placeholder="Phone Number" className="border p-2 w-full" />
        <Link
          href="/applications/aftercare/step-5"
          className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 inline-block"
        >
          Next Step
        </Link>
      </form>
    </main>
  );
}
