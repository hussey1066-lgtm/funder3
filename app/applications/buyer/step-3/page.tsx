"use client";
"use client";



import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function BuyerApplicationStep3() {
  const router = useRouter();

  const [type, setType] = useState("");
  const [form, setForm] = useState({});

  useEffect(() => {
    const step2 = JSON.parse(localStorage.getItem("buyer_step_2") || "{}");
    if (!step2.opportunityType) {
      router.push("/applications/buyer/step-2");
      return;
    }
    setType(step2.opportunityType);
  }, [router]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("buyer_step_3", JSON.stringify(form));
    router.push("/applications/buyer/review");
  };

  const renderBusinessFields = () => (
    <>
      <Field label="Preferred Sector" name="sector" placeholder="Hospitality, Retail, Services..." />
      <Field label="Minimum Revenue (€)" name="minRevenue" placeholder="e.g., 100,000" />
      <Field label="Minimum Profit (€)" name="minProfit" placeholder="e.g., 20,000" />
      <Field label="Business Size" name="size" placeholder="Small, Medium, Large" />
    </>
  );

  const renderCommercialFields = () => (
    <>
      <Field label="Location" name="location" placeholder="Madrid, Barcelona, Valencia..." />
      <Field label="Minimum Size (m²)" name="size" placeholder="e.g., 150" />
      <Field label="Usage Type" name="usage" placeholder="Retail, Office, Industrial..." />
    </>
  );

  const renderResidentialFields = () => (
    <>
      <Field label="Location" name="location" placeholder="Murcia, Alicante, Málaga..." />
      <Field label="Bedrooms" name="bedrooms" placeholder="e.g., 3" />
      <Field label="Bathrooms" name="bathrooms" placeholder="e.g., 2" />
      <Field label="Condition" name="condition" placeholder="New, Renovated, Needs Work" />
    </>
  );

  const renderRentalFields = () => (
    <>
      <Field label="Target Yield (%)" name="yield" placeholder="e.g., 6%" />
      <Field label="Occupancy Requirement" name="occupancy" placeholder="e.g., 90%" />
      <Field label="Location" name="location" placeholder="Murcia, Valencia, Sevilla..." />
    </>
  );

  const Field = ({ label, name, placeholder }) => (
    <div>
      <label className="block text-gray-700 font-medium mb-2">{label}</label>
      <input
        name={name}
        onChange={handleChange}
        className="w-full border rounded-xl p-3"
        placeholder={placeholder}
        required
      />
    </div>
  );

  return (
    <main className="max-w-3xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Buyer Application — Step 3</h1>
        <p className="text-gray-600 text-lg mt-2">
          Provide your requirements so we can match you with the right opportunities.
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="border rounded-xl p-8 bg-white shadow-sm space-y-8"
      >
        {type === "business" && renderBusinessFields()}
        {type === "commercial" && renderCommercialFields()}
        {type === "residential" && renderResidentialFields()}
        {type === "rental" && renderRentalFields()}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium"
        >
          Continue to Review
        </button>
      </form>

      <a
        href="/applications/buyer/step-2"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Step‑2
      </a>
    </main>
  );
}
