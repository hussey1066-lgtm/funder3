import Link from "next/link";

export default function ProfessionalServicesListerStep1() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Offer Your Service - Step 1</h1>
      <p className="mb-4">Tell us about your professional service.</p>

      <form className="space-y-4">
        <input type="text" placeholder="Service Name" className="border p-2 w-full" />
        <input type="text" placeholder="Specialty" className="border p-2 w-full" />
        <textarea placeholder="Description" className="border p-2 w-full" />

        <Link
          href="/applications/professional-services/step-2"
          className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 inline-block"
        >
          Next Step
        </Link>
      </form>
    </main>
  );
}
