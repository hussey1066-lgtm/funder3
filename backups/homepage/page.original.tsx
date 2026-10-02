export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* HERO */}
      <section className="bg-white border-b border-gray-200 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Money is only the beginning.
            </h1>
            <p className="mt-6 text-lg text-gray-700">
              People and businesses need money to change their lives or seize new opportunities.
              Funder gives you the money, the opportunities to use it, and the services to complete
              the whole journey.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="/applications/personal/step-1"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
              >
                Start personal funding
              </a>
              <a
                href="/applications/business/start"
                className="px-6 py-3 bg-gray-100 text-gray-800 rounded-lg font-medium hover:bg-gray-200"
              >
                Start business funding
              </a>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              Loans, investors, opportunities, service providers and aftercare—on one platform.
            </p>
          </div>

          <div className="hidden md:block">
            <div className="h-72 rounded-xl border bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
              <p className="text-sm font-semibold text-gray-700">Why people use Funder</p>
              <ul className="mt-4 space-y-2 text-gray-800 text-sm">
                <li>• Stabilise bank account</li>
                <li>• Buy property or a business</li>
                <li>• Buy vehicles or assets</li>
                <li>• Build or improve a property</li>
                <li>• Expand or upgrade a company</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* MARKETPLACE */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Explore opportunities</h2>
              <p className="mt-2 text-gray-600">
                Buyers come here to find property, businesses, vehicles and projects. Advertisers
                showcase their opportunities to a funding‑ready audience.
              </p>
            </div>
            <span className="hidden md:inline-flex px-3 py-1 text-xs rounded-full bg-green-50 text-green-700 border border-green-100">
              Active buyers browsing
            </span>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* Property */}
            <div className="bg-white p-5 rounded-xl border shadow-sm flex flex-col">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Property</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  Buy / Sell / Rent
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-600">
                Homes, apartments, land and commercial spaces for buyers, sellers and agents.
              </p>
              <div className="mt-4 bg-gray-50 rounded-lg p-3 text-xs text-gray-700">
                <p className="font-semibold text-gray-800">Featured adverts</p>
                <ul className="mt-2 space-y-1">
                  <li>• City apartment with flexible finance</li>
                  <li>• Coastal villa with renovation potential</li>
                  <li>• Mixed‑use commercial building for investors</li>
                </ul>
              </div>
              <div className="mt-4 flex justify-between text-sm">
                <a href="/marketplace/property" className="text-blue-600 hover:text-blue-700">
                  View property →
                </a>
                <a href="/advertise/property" className="text-gray-500 hover:text-gray-700">
                  Advertise property
                </a>
              </div>
            </div>

            {/* Businesses */}
            <div className="bg-white p-5 rounded-xl border shadow-sm flex flex-col">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Businesses</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  Buy / Sell
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-600">
                Existing businesses, franchises and start‑ups for buyers, sellers and investors.
              </p>
              <div className="mt-4 bg-gray-50 rounded-lg p-3 text-xs text-gray-700">
                <p className="font-semibold text-gray-800">Featured adverts</p>
                <ul className="mt-2 space-y-1">
                  <li>• Established café with loyal customers</li>
                  <li>• Online store ready to scale</li>
                  <li>• Local service business seeking investor</li>
                </ul>
              </div>
              <div className="mt-4 flex justify-between text-sm">
                <a href="/marketplace/businesses" className="text-blue-600 hover:text-blue-700">
                  View businesses →
                </a>
                <a href="/advertise/businesses" className="text-gray-500 hover:text-gray-700">
                  Advertise a business
                </a>
              </div>
            </div>

            {/* Vehicles */}
            <div className="bg-white p-5 rounded-xl border shadow-sm flex flex-col">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Vehicles</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  Buy / Sell
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-600">
                Cars, vans and commercial vehicles with tailored funding options.
              </p>
              <div className="mt-4 bg-gray-50 rounded-lg p-3 text-xs text-gray-700">
                <p className="font-semibold text-gray-800">Featured adverts</p>
                <ul className="mt-2 space-y-1">
                  <li>• Family SUV with low monthly payments</li>
                  <li>• Delivery van for growing businesses</li>
                  <li>• Fleet vehicles with flexible finance</li>
                </ul>
              </div>
              <div className="mt-4 flex justify-between text-sm">
                <a href="/marketplace/vehicles" className="text-blue-600 hover:text-blue-700">
                  View vehicles →
                </a>
                <a href="/advertise/vehicles" className="text-gray-500 hover:text-gray-700">
                  Advertise vehicles
                </a>
              </div>
            </div>

            {/* Projects */}
            <div className="bg-white p-5 rounded-xl border shadow-sm flex flex-col">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Projects & Build / Improve</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-100">
                  Plan / Fund / Deliver
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-600">
                Renovations, extensions, refurbishments and development projects.
              </p>
              <div className="mt-4 bg-gray-50 rounded-lg p-3 text-xs text-gray-700">
                <p className="font-semibold text-gray-800">Featured adverts</p>
                <ul className="mt-2 space-y-1">
                  <li>• Kitchen and bathroom renovation packages</li>
                  <li>• Loft conversion and extension specialists</li>
                  <li>• Full property refurbishment teams</li>
                </ul>
              </div>
              <div className="mt-4 flex justify-between text-sm">
                <a href="/marketplace/projects" className="text-blue-600 hover:text-blue-700">
                  View projects →
                </a>
                <a href="/advertise/projects" className="text-gray-500 hover:text-gray-700">
                  Advertise projects
                </a>
              </div>
            </div>

            {/* Financial health */}
            <div className="bg-white p-5 rounded-xl border shadow-sm flex flex-col">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Stabilise & Financial Health</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                  Support / Advice
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-600">
                For clients who need to stabilise their bank account, restructure debt or improve cash flow.
              </p>
              <div className="mt-4 bg-gray-50 rounded-lg p-3 text-xs text-gray-700">
                <p className="font-semibold text-gray-800">Featured support</p>
                <ul className="mt-2 space-y-1">
                  <li>• Budgeting and cash‑flow planning</li>
                  <li>• Debt consolidation and restructuring</li>
                  <li>• Ongoing financial coaching</li>
                </ul>
              </div>
              <div className="mt-4 flex justify-between text-sm">
                <a href="/support/financial-health" className="text-blue-600 hover:text-blue-700">
                  Explore support →
                </a>
                <a href="/advertise/financial-services" className="text-gray-500 hover:text-gray-700">
                  Advertise financial services
                </a>
              </div>
            </div>

            {/* Other */}
            <div className="bg-white p-5 rounded-xl border shadow-sm flex flex-col">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Other opportunities</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-gray-50 text-gray-700 border border-gray-200">
                  Flexible
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-600">
                Space for unique projects, niche investments and custom opportunities.
              </p>
              <div className="mt-4 bg-gray-50 rounded-lg p-3 text-xs text-gray-700">
                <p className="font-semibold text-gray-800">Examples</p>
                <ul className="mt-2 space-y-1">
                  <li>• Community projects and social enterprises</li>
                  <li>• Specialist equipment and assets</li>
                  <li>• Joint ventures and partnerships</li>
                </ul>
              </div>
              <div className="mt-4 flex justify-between text-sm">
                <a href="/marketplace/other" className="text-blue-600 hover:text-blue-700">
                  View other →
                </a>
                <a href="/advertise/other" className="text-gray-500 hover:text-gray-700">
                  Advertise here
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MONEY SECTION */}
      <section className="bg-white border-t border-b py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900">Get the money</h2>
          <p className="mt-2 text-gray-600">
            Loans, investors and future credit options to support every type of opportunity.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-5 rounded-lg border">
              <p className="font-semibold text-gray-900">Loans</p>
              <p className="mt-2 text-sm text-gray-600">
                Structured lending for personal and business needs, aligned with your goal.
              </p>
            </div>
            <div className="bg-gray-50 p-5 rounded-lg border">
              <p className="font-semibold text-gray-900">Investors & investments</p>
              <p className="mt-2 text-sm text-gray-600">
                Equity, partnership and investment options for businesses and projects.
              </p>
            </div>
            <div className="bg-gray-50 p-5 rounded-lg border">
              <p className="font-semibold text-gray-900">Credit cards (future)</p>
              <p className="mt-2 text-sm text-gray-600">
                Flexible credit solutions for everyday purchases and smaller opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE PROVIDERS */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900">Service providers</h2>
          <p className="mt-2 text-gray-600">
            Once the money is in place, you need the right professionals to complete the transaction.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border shadow-sm">
              <p className="font-semibold text-gray-900">Agents</p>
              <p className="mt-2 text-sm text-gray-600">
                Property and business agents to help you buy or sell.
              </p>
              <a href="/services/agents" className="mt-3 inline-block text-xs text-blue-600">
                View agents →
              </a>
            </div>
            <div className="bg-white p-5 rounded-xl border shadow-sm">
              <p className="font-semibold text-gray-900">Builders & trades</p>
              <p className="mt-2 text-sm text-gray-600">
                Builders, electricians, plumbers and trades for build and improve projects.
              </p>
              <a href="/services/builders" className="mt-3 inline-block text-xs text-blue-600">
                View builders →
              </a>
            </div>
            <div className="bg-white p-5 rounded-xl border shadow-sm">
              <p className="font-semibold text-gray-900">Legal & conveyancing</p>
              <p className="mt-2 text-sm text-gray-600">
                Lawyers and conveyancers for contracts, purchases and sales.
              </p>
              <a href="/services/legal" className="mt-3 inline-block text-xs text-blue-600">
                View legal services →
              </a>
            </div>
            <div className="bg-white p-5 rounded-xl border shadow-sm">
              <p className="font-semibold text-gray-900">Surveyors & valuers</p>
              <p className="mt-2 text-sm text-gray-600">
                Professional valuations, surveys and inspections.
              </p>
              <a href="/services/surveyors" className="mt-3 inline-block text-xs text-blue-600">
                View surveyors →
              </a>
            </div>
            <div className="bg-white p-5 rounded-xl border shadow-sm">
              <p className="font-semibold text-gray-900">Accountants & advisors</p>
              <p className="mt-2 text-sm text-gray-600">
                Tax advice, financial planning and business structuring.
              </p>
              <a href="/services/accountants" className="mt-3 inline-block text-xs text-blue-600">
                View accountants →
              </a>
            </div>
            <div className="bg-white p-5 rounded-xl border shadow-sm">
              <p className="font-semibold text-gray-900">Brokers & consultants</p>
              <p className="mt-2 text-sm text-gray-600">
                Specialist brokers and consultants for complex deals and bespoke opportunities.
              </p>
              <a href="/services/brokers" className="mt-3 inline-block text-xs text-blue-600">
                View brokers →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* AFTERCARE */}
      <section className="bg-gray-900 py-14">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white">Aftercare & ongoing support</h2>
          <p className="mt-2 text-gray-300">
            Once the purchase or project is complete, Funder helps you stay supported with maintenance,
            repairs, upgrades and ongoing services.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
              <p className="font-semibold text-white">Maintenance</p>
              <p className="mt-2 text-gray-300">Regular upkeep for properties, vehicles and assets.</p>
            </div>
            <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
              <p className="font-semibold text-white">Repairs</p>
              <p className="mt-2 text-gray-300">Reactive and planned repairs to protect your investment.</p>
            </div>
            <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
              <p className="font-semibold text-white">Upgrades</p>
              <p className="mt-2 text-gray-300">Improvements and enhancements to increase value.</p>
            </div>
            <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
              <p className="font-semibold text-white">Ongoing services</p>
              <p className="mt-2 text-gray-300">Long‑term support from trusted providers.</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="/services/aftercare"
              className="px-6 py-3 rounded-lg bg-white text-gray-900 text-sm font-medium hover:bg-gray-100"
            >
              Explore aftercare providers
            </a>
            <a
              href="/advertise/aftercare"
              className="px-6 py-3 rounded-lg border border-gray-500 text-sm font-medium text-gray-200 hover:bg-gray-800"
            >
              Advertise aftercare services
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
