import Link from "next/link";

export default function LoanStep1() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Need a Loan?</h1>
      <p className="mb-8">Choose the type of loan to continue:</p>

      <div className="flex gap-6">
        <Link
          href="/applications/personal/step-1"
          className="px-6 py-4 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition"
        >
          Personal Loan
        </Link>

        <Link
          href="/applications/business/step-1"
          className="px-6 py-4 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 transition"
        >
          Business Loan
        </Link>
      </div>
    </main>
  );
}
