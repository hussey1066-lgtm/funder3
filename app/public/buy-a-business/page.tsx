
export default function BuyABusinessPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* HERO */}
      <section className="w-full bg-gradient-to-br from-yellow-600 to-lime-600 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          <h1 className="text-4xl md:text-6xl font-bold">
            Buy a Business
          </h1>

          <p className="text-lg md:text-xl max-w-2xl text-yellow-100">
            Discover profitable businesses ready for acquisition. Verified listings, secure messaging, and a structured buying process.
          </p>

          <a
            href="/applications/business/step-1"
            className="mt-4 inline-block px-10 py-4 bg-white text-yellow-700 font-semibold text-lg rounded-lg shadow hover:bg-gray-100 transition"
          >
            Start Buying
          </a>
        </div>
      </section>

      {/* WHY BUY THROUGH FUNDER3 */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6">Why Buyers Choose Funder3</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg text-gray-700">
          <li>Verified business listings</li>
          <li>Direct access to owners and brokers</li>
          <li>Secure messaging and negotiation</li>
          <li>Structured acquisition workflow</li>
          <li>Off‑market opportunities</li>
          <li>Industry‑specific filters</li>
          <li>Financial insights and documentation</li>
          <li>Fast, transparent communication</li>
        </ul>
      </section>

      {/* HOW BUYING WORKS */}
      <section className="max-w-5xl mx-auto px-6 py-16 border-t border-gray-100">
        <h2 className="text-3xl font-bold mb-6">How Buying Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-white">
            <h3 className="text-xl font-semibold mb-2">1. Start Your Application</h3>
            <p className="text-gray-700">
              Begin the acquisition process with a simple step‑1 form.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-white">
            <h3 className="text-xl font-semibold mb-2">2. Connect with Sellers</h3>
            <p className="text-gray-700">
              Message owners or brokers securely through the platform.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-white">
            <h3 className="text-xl font-semibold mb-2">3. Negotiate & Acquire</h3>
            <p className="text-gray-700">
              Use deal rooms, documents, and partner services to complete the purchase.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Buy a Business?</h2>
        <p className="text-lg text-gray-700 mb-8">
          Start your acquisition journey now.
        </p>

        <a
          href="/applications/business/step-1"
          className="px-12 py-4 bg-yellow-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-yellow-700 transition"
        >
          Begin Step 1
        </a>
      </section>

    </main>
  );
}
