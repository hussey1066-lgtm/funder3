"use client";

type SearchResultsProps = {
  setStep: (step: number) => void;
};

export default function SearchResults({
  setStep,
}: SearchResultsProps) {
  return (
    <div className="space-y-8">

      <div>

        <div className="text-amber-400 uppercase tracking-[0.25em] text-sm font-semibold mb-4">
          Andy Recommendation
        </div>

        <h1 className="text-5xl font-bold">
          Matching Properties Found
        </h1>

        <p className="text-zinc-400 mt-4 text-xl">
          We found properties matching your requirements.
        </p>

      </div>

      {/* PROPERTY 1 */}

      <div className="bg-zinc-900 border border-zinc-700 rounded-3xl p-8">

        <div className="flex justify-between items-start">

          <div>

            <div className="text-zinc-400 mb-2">
              Residential Apartment
            </div>

            <h2 className="text-3xl font-bold">
              Chelsea Apartment
            </h2>

          </div>

          <div className="text-amber-400 text-2xl font-bold">
            £975,000
          </div>

        </div>

        <div className="mt-4 space-y-2">

          <div>📍 Chelsea, London SW3</div>
          <div>🛏 2 Bedrooms</div>
          <div>🚿 2 Bathrooms</div>
          <div>📏 1,180 sq ft</div>

        </div>

        <button className="mt-6 bg-amber-500 text-black px-6 py-3 rounded-2xl font-bold">
          View Property
        </button>

      </div>

      {/* PROPERTY 2 */}

      <div className="bg-zinc-900 border border-zinc-700 rounded-3xl p-8">

        <div className="flex justify-between items-start">

          <div>

            <div className="text-zinc-400 mb-2">
              Residential Apartment
            </div>

            <h2 className="text-3xl font-bold">
              Kensington Apartment
            </h2>

          </div>

          <div className="text-amber-400 text-2xl font-bold">
            £1,000,000
          </div>

        </div>

        <div className="mt-4 space-y-2">

          <div>📍 Kensington, London W8</div>
          <div>🛏 2 Bedrooms</div>
          <div>🚿 2 Bathrooms</div>
          <div>📏 1,240 sq ft</div>

        </div>

        <button className="mt-6 bg-amber-500 text-black px-6 py-3 rounded-2xl font-bold">
          View Property
        </button>

      </div>

      {/* HELP SECTION */}

      <div className="bg-zinc-900 border border-zinc-700 rounded-3xl p-8">

        <h2 className="text-3xl font-bold mb-2">
          Can't Find What You're Looking For?
        </h2>

        <p className="text-zinc-400 mb-8 text-lg">
          That's okay. Property searches often need a little refining.
          Andy can help you explore more opportunities and continue searching.
        </p>

        <div className="grid md:grid-cols-2 gap-4">

          <button
            onClick={() => setStep(1)}
            className="bg-blue-700 hover:bg-blue-600 p-6 rounded-2xl text-left transition-all"
          >
            <div className="text-xl font-bold mb-2">
              🔍 Refine My Search
            </div>

            <div className="text-sm opacity-90">
              Change your location, budget, property type or requirements.
            </div>
          </button>

          <button
            onClick={() => setStep(3)}
            className="bg-purple-700 hover:bg-purple-600 p-6 rounded-2xl text-left transition-all"
          >
            <div className="text-xl font-bold mb-2">
              📍 Widen My Search Area
            </div>

            <div className="text-sm opacity-90">
              Expand your search to nearby towns, cities and regions.
            </div>
          </button>

          <button
            onClick={() => setStep(31)}
            className="bg-green-700 hover:bg-green-600 p-6 rounded-2xl text-left transition-all"
          >
            <div className="text-xl font-bold mb-2">
              🔔 Create a Wanted Alert
            </div>

            <div className="text-sm opacity-90">
              Tell me what you're looking for and I'll let you know when suitable properties become available.
            </div>
          </button>

          <button
            onClick={() => setStep(2)}
            className="bg-orange-700 hover:bg-orange-600 p-6 rounded-2xl text-left transition-all"
          >
            <div className="text-xl font-bold mb-2">
              🤝 Ask Andy For Help
            </div>

            <div className="text-sm opacity-90">
              I can help widen your search, refine your requirements, or look for similar opportunities through partner property sources.
            </div>
          </button>

        </div>

      </div>

    </div>
  );
}
