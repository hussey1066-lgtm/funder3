


export default function Page() {
  return (
    <main className="max-w-6xl mx-auto py-20 space-y-24 px-6">
      <header className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Want to Sell a Business?</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Start your business sale journey and connect with serious buyers.
        </p>
      </header>

      <section className="text-center">
        <a
          href="/applications/business/step-1"
          className="px-12 py-4 bg-emerald-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-emerald-700 transition"
        >
          Start Selling
        </a>
      </section>
    </main>
  );
}
