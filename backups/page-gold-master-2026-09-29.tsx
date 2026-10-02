import {
  ArrowRight,
  Banknote,
  Briefcase,
  Building2,
  HeartHandshake,
  Home,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.18),transparent_40%)]" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-36">

          <div className="max-w-4xl">

            <p className="uppercase tracking-[0.3em] text-amber-400 text-sm">
              A Brighter Tomorrow Starts Here
            </p>

            <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-tight">
              Money is only
              <br />
              the beginning.
            </h1>

            <p className="mt-8 text-2xl md:text-3xl text-slate-200">
              Funder turns your aspirations into reality.
            </p>

            <p className="mt-8 max-w-3xl text-lg text-slate-400">
              Whether you're buying a home, building a business,
              creating wealth, improving your financial position,
              investing in the future or pursuing a lifelong ambition,
              Funder connects funding, opportunities, services and
              ongoing support into one complete journey.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="/applications/personal/step-1"
                className="px-8 py-4 rounded-xl bg-amber-500  href="/marketplace"
                className="px-8 py-4 rounded-xl border border</div>

        </div>
      </section>

      {/* JOURNEY */}
      <section className="py-24 border-t border-slate-800">

        <div className="max-w-6xl mx-auto px-6">

          <div className="text-center">

            <h2 className="text-4xl md:text-5xl font-bold">
              Your Journey
            </h2>

            <p className="mt-4 text-slate-400">
              Every aspiration starts with a goal.
            </p>

          </div>

          <div className="mt-16 grid md:grid-cols-6 gap-4">

            {[
              "Aspiration",
              "Funding",
              "Opportunities",
              "Services",
              "Aftercare",
              "Reality",
            ].map((step) => (
              <div
                key={step}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center"
              >
                <p className="font-semibold">{step}</p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* FUNDING */}

      <section className="py-20">

        <div className="max-w-6xl mx-auto px-6">

          <div className="text-center">

            <h2 className="text-4xl font-bold">
              Funding
            </h2>

            <p className="mt-3 text-slate-400">
              Access the capital required to move forward.
            </p>

          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <Banknote className="w-10 h-10 text-blue-400" />
              <h3 className="mt-4 text-xl font-semibold">
                Loans
              </h3>
              <p className="mt-3 text-slate-400">
                Personal, business, property and asset funding.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <TrendingUp className="w-10 h-10 text-blue-400" />
              <h3 className="mt-4 text-xl font-semibold">
                Investors
              </h3>
              <p className="mt-3 text-slate-400">
                Capital, partnerships, funding and investment opportunities.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <ShieldCheck className="w-10 h-10 text-blue-400" />
              <h3 className="mt-4 text-xl font-semibold">
                Financial Health
              </h3>
              <p className="mt-3 text-slate-400">
                Debt restructuring, budgeting and financial guidance.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* OPPORTUNITIES */}

      <section className="py-20 bg-slate-900/40">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">

            <h2 className="text-4xl font-bold">
              Opportunities
            </h2>

            <p className="mt-3 text-slate-400">
              Turn funding into opportunity.
            </p>

          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-5 gap-6">

            <a href="/property" className="bg-slate-900 border border-slate-0" />
              <h3 className="mt-4 font-semibold">Property</h3>
              <p className="mt-2 text-sm text-slate-400">
                Buy • Sell • Rent • Invest
              </p>
            </a>

            <a href="/businesses" className="bg-slate-900e="w-8 h-8 text-emerald-400" />
              <h3 className="mt-4 font-semibold">Businesses</h3>
              <p className="mt-2 text-sm text-slate-400">
                Buy • Sell • Invest • Grow
              </p>
            </a>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <Building2 className="w-8 h-8 text-emerald-400" />
              <h3 className="mt-4 font-semibold">Vehicles</h3>
              <p className="mt-2 text-sm text-slate-400">
                Cars • Commercial • Assets
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <Target className="w-8 h-8 text-emerald-400" />
              <h3 className="mt-4 font-semibold">Projects</h3>
              <p className="mt-2 text-sm text-slate-400">
                Build • Improve • Develop
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <TrendingUp className="w-8 h-8 text-emerald-400" />
              <h3 className="mt-4 font-semibold">
                Special Opportunities
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Partnerships • Investments • Ventures
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* SERVICES */}

      <section className="py-20">

        <div className="max-w-6xl mx-auto px-6">

          <div className="text-center">

            <h2 className="text-4xl font-bold">
              Services
            </h2>

            <p className="mt-3 text-slate-400">
              The right people make all the difference.
            </p>

          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <Users className="w-8 h-8 text-purple-400" />
              <h3 className="mt-4 font-semibold">Agents & Brokers</h3>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <ShieldCheck className="w-8 h-8 text-purple-400" />
              <h3 className="mt-4 font-semibold">Legal & Financial</h3>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <HeartHandshake className="w-8 h-8 text-purple-400" />
              <h3 className="mt-4 font-semibold">Professional Support</h3>
            </div>

          </div>

        </div>

      </section>

      {/* AFTERCARE */}

      <section className="py-20 bg-slate-900">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold">
            Aftercare
          </h2>

          <p className="mt-4 max-w-3xl mx-auto text-slate-400">
            Most platforms stop when the transaction completes.
            Funder continues supporting your journey.
          </p>

          <div className="mt-12 grid md:grid-cols-4 gap-6">

            {[
              "Maintenance",
              "Repairs",
              "Upgrades",
              "Ongoing Support",
            ].map((item) => (
              <div
                key={item}
                className="bg-slate-800 rounded-2xl p-6"
              >
                <Wrench className="w-8 h-8 text-orange-400 mx-auto" />
                <p className="mt-4 font-semibold">
                  {item}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* REALITY */}

      <section className="py-24">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-bold">
            Reality
          </h2>

          <p className="mt-6 text-xl text-slate-400">
            Aspirations become achievements.
          </p>

          <div className="mt-12 grid md:grid-cols-5 gap-4">

            {[
              "Home Ownership",
              "Business Ownership",
              "Financial Growth",
              "Wealth Creation",
              "A Better Future",
            ].map((item) => (
              <div
                key={item}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5"
              >
                {item}
              </div>
            ))}

          </div>

          /applications/personal/step-1
            Start Your Journey
            <ArrowRight className="w-5 h-5" />
          </a>

        </div>

      </section>

    </div>
  );
}
