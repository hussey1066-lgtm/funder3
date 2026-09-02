


import BuildingNavigation from "./buildingnavigation";

export default function BuildingPage() {
  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">building services</h1>
      <p className="text-gray-700 mb-10">
        plumbers, electricians, builders, and surveyors available for post‑funding or post‑purchase support.
      </p>
      <BuildingNavigation />
    </div>
  );
}
