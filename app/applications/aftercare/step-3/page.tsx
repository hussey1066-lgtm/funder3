import Link from "next/link";

export default function AftercareListerStep3() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Offer Aftercare Service - Step 3</h1>
      <p className="mb-4">Where do you provide services?</p>

      <form className="space-y-4">
        <input type="text" placeholder="Coverage Area" className="border p-2 w-full" />
        <Link
          href="/applications/aftercare/step-4"
          className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 inline-block"
        >
          Next Step
        </Link>
      </form>
    </main>
  );
}
