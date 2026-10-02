


export default function DealRoom({ params }: any) {
  const id = params?.id ?? null;

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-16">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Overview</h1>
        <p className="text-gray-600 text-lg">
          Deal Room ID: {id}
        </p>
      </header>

      <section className="space-y-6">
        <div className="p-6 border rounded-xl bg-white shadow-sm">
          <p className="text-gray-800">
            This is the main Deal Room page. Replace with real content later.
          </p>
        </div>
      </section>

      <a
        href={`/deal-room/${id}/dashboard`}
        className="block text-gray-600 underline text-sm text-center"
      >
        Go to Dashboard
      </a>
    </main>
  );
}
