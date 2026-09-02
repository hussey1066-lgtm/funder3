"use client";
"use client";



import { useEffect, useState } from "react";

export default function BuyerSettings() {
  const [settings, setSettings] = useState({
    buyerType: "",
    budgetMin: "",
    budgetMax: "",
    sectors: "",
    experience: "",
    financeNeeded: "",
    financeAmount: "",
    preferredLocation: "",
  });

  const [loaded, setLoaded] = useState(false);

  // Load settings safely on client
  useEffect(() => {
    try {
      const saved = localStorage.getItem("buyerSettings");
      if (saved) {
        setSettings(JSON.parse(saved));
      }
    } catch (e) {
      console.log("LocalStorage unavailable:", e);
    }
    setLoaded(true);
  }, []);

  function update(field, value) {
    const updated = { ...settings, [field]: value };
    setSettings(updated);
    localStorage.setItem("buyerSettings", JSON.stringify(updated));
  }

  if (!loaded) {
    return (
      <main className="p-10">
        <h1 className="text-3xl font-bold">Buyer Settings</h1>
        <p className="text-gray-600 mt-4">Loading your settings…</p>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Buyer Settings</h1>
        <p className="text-gray-600 text-lg">
          Configure your buyer profile for better marketplace matching.
        </p>
      </header>

      {/* SETTINGS FORM */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-8">
        <h2 className="text-2xl font-bold">Your Buyer Profile</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <select
            className="border rounded-xl p-4 text-lg"
            value={settings.buyerType}
            onChange={(e) => update("buyerType", e.target.value)}
          >
            <option value="">Buyer Type</option>
            <option value="Individual">Individual</option>
            <option value="Company">Company</option>
            <option value="Investor">Investor</option>
          </select>

          <input
            className="border rounded-xl p-4 text-lg"
            placeholder="Preferred Location"
            value={settings.preferredLocation}
            onChange={(e) => update("preferredLocation", e.target.value)}
          />

          <input
            className="border rounded-xl p-4 text-lg"
            placeholder="Budget Min (£)"
            value={settings.budgetMin}
            onChange={(e) => update("budgetMin", e.target.value)}
          />

          <input
            className="border rounded-xl p-4 text-lg"
            placeholder="Budget Max (£)"
            value={settings.budgetMax}
            onChange={(e) => update("budgetMax", e.target.value)}
          />

          <input
            className="border rounded-xl p-4 text-lg"
            placeholder="Preferred Sectors (comma separated)"
            value={settings.sectors}
            onChange={(e) => update("sectors", e.target.value)}
          />

          <input
            className="border rounded-xl p-4 text-lg"
            placeholder="Experience Level"
            value={settings.experience}
            onChange={(e) => update("experience", e.target.value)}
          />

          <select
            className="border rounded-xl p-4 text-lg"
            value={settings.financeNeeded}
            onChange={(e) => update("financeNeeded", e.target.value)}
          >
            <option value="">Need Finance?</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>

          {settings.financeNeeded === "Yes" && (
            <input
              className="border rounded-xl p-4 text-lg"
              placeholder="Finance Amount (£)"
              value={settings.financeAmount}
              onChange={(e) => update("financeAmount", e.target.value)}
            />
          )}
        </div>
      </section>

      {/* SETTINGS PREVIEW */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">Saved Settings Preview</h2>

        <pre className="bg-gray-100 p-6 rounded-xl text-sm">
{JSON.stringify(settings, null, 2)}
        </pre>
      </section>

      {/* BACK */}
      <a
        href="/buyer/dashboard"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Buyer Dashboard
      </a>
    </main>
  );
}
