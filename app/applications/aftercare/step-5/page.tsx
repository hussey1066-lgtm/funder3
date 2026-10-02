import Link from "next/link";

export default function AftercareListerStep5() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Offer Aftercare Service - Step 5</h1>
      <p className="mb-4">Review your information and choose a listing plan.</p>

      <div className="border p-4 rounded mb-6">
        [Dummy summary of entered data]
      </div>

      <h2 className="text-xl font-semibold mb-4">Choose Your Plan</h2>
      <ul className="space-y-4">
        <li className="border p-4 rounded">
          <strong>Starter Listing</strong> — Free for 3 months, then A$20/month
        </li>
        <li className="border p-4 rounded">
          <strong>Featured Listing</strong> — A$49/month, highlighted placement + priority search
        </li>
        <li className="border p-4 rounded">
          <strong>Agency Bundle</strong> — A$99/month, up to 5 listings + featured slot
        </li>
      </ul>

      <Link
        href="/applications/aftercare/step-6"
        className="mt-6 inline-block px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Confirm & Submit
      </Link>
    </main>
  );
}
