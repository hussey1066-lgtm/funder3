
export default function AdminSystemAlerts() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white px-6 py-24">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-6">System Alerts & Flags</h1>
        <p className="text-lg text-slate-300 mb-12">
          Monitor platform‑wide issues, flagged users, and high‑risk applications.
        </p>

        {/* Critical Alerts */}
        <div className="bg-red-500/10 p-8 rounded-2xl backdrop-blur-sm border border-red-500/30 mb-16">
          <h2 className="text-2xl font-semibold mb-4 text-red-400">Critical Alerts</h2>

          <div className="space-y-6">

            <div className="flex justify-between items-center border-b border-red-500/20 pb-4">
              <p className="text-red-300">
                High error rate detected in application processing service.
              </p>
              <a
                href="/admin/alerts"
                className="px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:opacity-90 transition"
              >
                Investigate
              </a>
            </div>

            <div className="flex justify-between items-center">
              <p className="text-red-300">
                Payment gateway latency spike detected.
              </p>
              <a
                href="/admin/alerts"
                className="px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:opacity-90 transition"
              >
                View Logs
              </a>
            </div>

          </div>
        </div>

        {/* Flagged Applications */}
        <div className="bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10 mb-16">
          <h2 className="text-2xl font-semibold mb-6">Flagged Applications</h2>

          <div className="space-y-6">

            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <p className="text-slate-300">
                Application #003 — <span className="text-white font-semibold">BlueWave Logistics</span>  
                <span className="text-yellow-300 font-semibold ml-2">Medium Risk</span>
              </p>
              <a
                href="/admin/applications/3"
                className="px-4 py-2 bg-white text-slate-900 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Review
              </a>
            </div>

            <div className="flex justify-between items-center">
              <p className="text-slate-300">
                Application #014 — <span className="text-white font-semibold">GreenTech Solutions</span>  
                <span className="text-red-400 font-semibold ml-2">High Risk</span>
              </p>
              <a
                href="/admin/applications/14"
                className="px-4 py-2 bg-white text-slate-900 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Review
              </a>
            </div>

          </div>
        </div>

        {/* Flagged Users */}
        <div className="bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
          <h2 className="text-2xl font-semibold mb-6">Flagged Users</h2>

          <div className="space-y-6">

            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <p className="text-slate-300">
                <span className="text-white font-semibold">Sarah Lopez</span> — unusual login activity  
                <span className="text-yellow-300 font-semibold ml-2">Warning</span>
              </p>
              <a
                href="/admin/users/3"
                className="px-4 py-2 bg-white text-slate-900 rounded-lg font-semibold hover:opacity-90 transition"
              >
                View User
              </a>
            </div>

            <div className="flex justify-between items-center">
              <p className="text-slate-300">
                <span className="text-white font-semibold">BlueWave Finance</span> — multiple failed API calls  
                <span className="text-red-400 font-semibold ml-2">Critical</span>
              </p>
              <a
                href="/admin/users/2"
                className="px-4 py-2 bg-white text-slate-900 rounded-lg font-semibold hover:opacity-90 transition"
              >
                View User
              </a>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}
