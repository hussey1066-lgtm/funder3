import PricingPlans from "@/app/components/PricingPlans";

export default function BusinessInvestmentStep5() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">List Your Business Investment - Step 5</h1>
      <p className="mb-4">Review your information and choose a listing plan.</p>

      <div className="border p-4 rounded mb-6">[Dummy summary of entered data]</div>

      <PricingPlans nextHref="/applications/business-investment/step-6" />
    </main>
  );
}
