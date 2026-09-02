


import { ReactNode } from "react";

export default function BuyerReviewPage() {
  // Example review data — adjust to your real data structure
  const reviewData: Record<string, ReactNode> = {
    name: "John Doe",
    email: "john@example.com",
    company: "Acme Corp",
    revenue: "€500,000",
    employees: "12",
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Review Your Application</h1>

      <div className="space-y-4">
        {Object.entries(reviewData).map(([key, value]) => (
          <div key={key} className="flex justify-between border-b pb-2">
            <span className="font-medium capitalize">{key}</span>
            <span className="text-slate-700">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
