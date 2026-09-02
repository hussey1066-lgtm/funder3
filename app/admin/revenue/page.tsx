
export default function AdminRevenueOverview() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white px-6 py-24">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-6">Revenue & Billing Overview</h1>
        <p className="text-lg text-slate-300 mb-12">
          Platform‑wide financial performance, subscription metrics, and billing activity.
        </p>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">

          <div className="bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
            <p className="text-slate-400">Total Revenue (YTD)</p>
            <p className="text-3xl font-bold mt-2">€182,400</p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
            <p className="text-slate-400">Monthly Recurring Revenue</p>
            <p className="text-3xl font-bold mt-2">€14,820</p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
            <p className="text-slate-400">Active Subscriptions</p>
            <p className="text-3xl font-bold mt-2">128</p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
            <p className="text-slate-400">Churn Rate</p>
            <p className="text-3xl font-bold mt-2 text-red-400">3.1%</p>
          </div>

        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">

          <div className="bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10 h-80 flex items-center justify-center text-slate-400">
            <p>📈 Revenue Growth (chart placeholder)</p>
          </div>

          <div className="bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10 h-80 flex items-center justify-center text-slate-400">
            <p>📊 Subscription Trends (chart placeholder)</p>
          </div>

        </div>

        {/* Recent Invoices */}
        <div className="bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10 mb-16">
          <h2 className="text-2xl font-semibold mb-6">Recent Invoices</h2>

          <div className="space-y-6">

            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <p className="text-slate-300">
                BlueWave Finance — €79 — January 2026
              </p>
              <a
                href="/admin/revenue"
                className="px-4 py-2 bg-white text-slate-900 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Download
              </a>
            </div>

            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <p className="text-slate-300">
                GreenTech Lending — €149 — January 2026
              </p>
              <a
                href="/admin/revenue"
                className="px-4 py-2 bg-white text-slate-900 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Download
              </a>
            </div>

            <div className="flex justify-between items-center">
              <p className="text-slate-300">
                MicroFund Capital — €49 — December 2025
              </p>
              <a
                href="/admin/revenue"
                className="px-4 py-2 bg-white text-slate-900 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Download
              </a>
            </div>

          </div>
        </div>

        {/* Billing Actions */}
        <div className="flex flex-col sm:flex-row gap-6">

          <a
            href="/admin/billing"
            className="flex-1 text-center px-8 py-4 bg-white text-slate-900 rounded-xl font-semibold shadow-lg hover:opacity-90 transition"
          >
            Manage Billing Settings
          </a>

          <a
            href="/admin/revenue"
            className="flex-1 text-center px-8 py-4 bg-white/20 text-white rounded-xl font-semibold shadow-lg hover:bg-white/30 transition"
          >
            Export Financial Report
          </a>

        </div>

      </div>
    </main>
  );
}
