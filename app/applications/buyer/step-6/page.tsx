


export default function Page() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-12">
      <h1 className="text-4xl font-bold">Review & Activate</h1>
      <p className="text-gray-600 text-lg">
        Review and activate your buyer profile.
      </p>

      <div className="p-6 border rounded-xl bg-gray-50">
        <p className="text-gray-700">
          Your buyer profile is almost ready. Once activated, sellers will be able to view your information and reach out.
        </p>
      </div>

      <a
        href="/dashboard/buyer"
        className="block w-full text-center px-10 py-4 bg-green-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-green-700 transition"
      >
        Activate Buyer Profile
      </a>
    </main>
  );
}
