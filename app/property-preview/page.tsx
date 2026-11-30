"use client";

import { useRouter } from "next/navigation";

export default function PropertyPreview() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}

      <section className="border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-8 py-20">

          <div className="text-amber-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            Property Marketplace
          </div>

          <h1 className="text-6xl md:text-7xl font-black mb-6">
            Andy AI Concierge
          </h1>

          <p className="text-2xl text-zinc-300 max-w-3xl">
            I noticed you've selected Property.
            How can I help you today?
          </p>

        </div>
      </section>

      {/* MAIN CONTENT */}

      <section className="max-w-7xl mx-auto px-8 py-16">

        <h2 className="text-3xl font-bold mb-10">
          Start Here
        </h2>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* BUY */}

          <button
            type="button"
            onClick={() => router.push("/andy?market=buy")}
            className="
              text-left
              rounded-3xl
              p-10
              bg-blue-700
              hover:bg-blue-600
              hover:scale-[1.02]
              transition-all
              duration-300
              focus:outline-none
              focus:ring-4
              focus:ring-white/40
            "
          >
            <div className="text-5xl mb-5">
              🏡
            </div>

            <h3 className="text-3xl font-bold mb-4">
              Buy a Property
            </h3>

            <p className="text-blue-100 text-lg">
              Find residential, commercial and
              investment opportunities.
            </p>
          </button>

          {/* SELL */}

          <button
            type="button"
            onClick={() => router.push("/andy?market=sell")}
            className="
              text-left
              rounded-3xl
              p-10
              bg-green-700
              hover:bg-green-600
              hover:scale-[1.02]
              transition-all
              duration-300
              focus:outline-none
              focus:ring-4
              focus:ring-white/40
            "
          >
            <div className="text-5xl mb-5">
              🏠
            </div>

            <h3 className="text-3xl font-bold mb-4">
              Sell a Property
            </h3>

            <p className="text-green-100 text-lg">
              Market your property to qualified buyers.
            </p>
          </button>

          {/* RENT */}

          <button
            type="button"
            onClick={() => router.push("/andy?market=rent")}
            className="
              text-left
              rounded-3xl
              p-10
              bg-purple-700
              hover:bg-purple-600
              hover:scale-[1.02]
              transition-all
              duration-300
              focus:outline-none
              focus:ring-4
              focus:ring-white/40
            "
          >
            <div className="text-5xl mb-5">
              🔑
            </div>

            <h3 className="text-3xl font-bold mb-4">
              Rent a Property
            </h3>

            <p className="text-purple-100 text-lg">
              Find residential and commercial
              rental opportunities.
            </p>
          </button>

          {/* LIST RENTAL */}

          <button
            type="button"
            onClick={() => router.push("/andy?market=list-rental")}
            className="
              text-left
              rounded-3xl
              p-10
              bg-orange-700
              hover:bg-orange-600
              hover:scale-[1.02]
              transition-all
              duration-300
              focus:outline-none
              focus:ring-4
              focus:ring-white/40
            "
          >
            <div className="text-5xl mb-5">
              🏢
            </div>

            <h3 className="text-3xl font-bold mb-4">
              List a Rental Property
            </h3>

            <p className="text-orange-100 text-lg">
              Advertise a residential or
              commercial rental property.
            </p>
          </button>

        </div>

        {/* EXISTING CLIENTS */}

        <div className="mt-20">

          <h2 className="text-3xl font-bold mb-8">
            Existing Clients
          </h2>

          <button
            type="button"
            onClick={() => router.push("/login")}
            className="
              w-full
              text-left
              rounded-3xl
              p-10
              bg-zinc-900
              border
              border-zinc-700
              hover:border-amber-500
              hover:scale-[1.01]
              transition-all
              duration-300
              focus:outline-none
              focus:ring-4
              focus:ring-amber-500/40
            "
          >
            <div className="text-5xl mb-5">
              🔐
            </div>

<h3 className="text-3xl font-bold mb-4">
  Log In
</h3>

<p className="text-zinc-400 text-lg">
  Access your transactions,
  deal rooms, listings,
  messages and account activity.
</p>

</button>

</div>

</section>

</main>
  );
}
``
  
