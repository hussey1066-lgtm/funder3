"use client";
"use client";



import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BuyerApplicationStep2() {
  const router = useRouter();

  const [type, setType] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save selection for Step 3
    localStorage.setItem(
      "buyer_step_2",
      JSON.stringify({ opportunityType: type })
    );

    router.push("/applications/buyer/step-3");
  };

  return (
    <main className="max-w-3xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Buyer Application — Step 2</h1>
        <p className="text-gray-600 text-lg mt-2">
          Choose the type of opportunity you're looking for.
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="border rounded-xl p-8 bg-white shadow-sm space-y-8"
      >
        <div>
          <label className="block text-gray-700 font-medium mb-4">
            Opportunity Type
          </label>

          <div className="space-y-4">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="type"
                value="business"
                checked={type === "business"}
                onChange={(e) => setType(e.target.value)}
                required
              />
              <span className="text-gray-700">Business Acquisition</span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="type"
                value="commercial"
                checked={type === "commercial"}
                onChange={(e) => setType(e.target.value)}
              />
              <span className="text-gray-700">Commercial Property</span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="type"
                value="residential"
                checked={type === "residential"}
                onChange={(e) => setType(e.target.value)}
              />
              <span className="text-gray-700">Residential Property</span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="type"
                value="rental"
                checked={type === "rental"}
                onChange={(e) => setType(e.target.value)}
              />
              <span className="text-gray-700">Rental Investment</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium"
        >
          Continue to Step‑3
        </button>
      </form>

      <a
        href="/applications/buyer/step-1"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Step‑1
      </a>
    </main>
  );
}
