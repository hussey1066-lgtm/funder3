


export default function BuyerSupportOnboardingHelp() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Onboarding Help</h1>
        <p className="text-gray-600 text-lg mt-2">
          Understand how the buyer onboarding process works and how to complete each step smoothly.
        </p>
      </section>

      {/* Step 1 */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Step 1 — Personal & Buyer Details</h2>

        <p className="text-gray-700">
          Step 1 collects your basic buyer information so sellers know who you are.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Your name and contact details</li>
          <li>Your buyer type (individual, company, investor)</li>
          <li>Your budget range</li>
          <li>Your experience and preferred sectors</li>
        </ul>

        <p className="text-gray-700">
          Completing Step 1 unlocks messaging, saved listings, and recommendations.
        </p>
      </section>

      {/* Step 2 */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Step 2 — Opportunity Type</h2>

        <p className="text-gray-700">
          Step 2 defines what kind of opportunity you're looking for.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Business acquisition</li>
          <li>Commercial property</li>
          <li>Residential property</li>
          <li>Rental investment</li>
        </ul>

        <p className="text-gray-700">
          Your choice determines which requirements appear in Step 3.
        </p>
      </section>

      {/* Step 3 */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Step 3 — Requirements</h2>

        <p className="text-gray-700">
          Step 3 collects the specific criteria for your acquisition.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li><strong>Business:</strong> Revenue, profit, sector, size</li>
          <li><strong>Commercial property:</strong> Minimum size, location</li>
          <li><strong>Residential property:</strong> Bedrooms, bathrooms</li>
          <li><strong>Rental investment:</strong> Target yield</li>
        </ul>

        <p className="text-gray-700">
          Completing Step 3 activates personalized recommendations and match alerts.
        </p>
      </section>

      {/* Verification */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Verification (Optional)</h2>

        <p className="text-gray-700">
          Some sellers require verification before sharing sensitive documents or financials.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Identity verification</li>
          <li>Proof of funds</li>
          <li>Business background</li>
        </ul>

        <p className="text-gray-700">
          Verification increases trust and speeds up seller responses.
        </p>
      </section>

      {/* Troubleshooting */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Troubleshooting Onboarding</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>My progress isn’t saving:</strong>  
            Ensure your browser allows local storage.
          </li>
          <li>
            <strong>I can’t continue to the next step:</strong>  
            Check for missing required fields.
          </li>
          <li>
            <strong>My profile looks incorrect:</strong>  
            Edit details from Buyer Dashboard → Profile.
          </li>
          <li>
            <strong>Recommendations aren’t appearing:</strong>  
            Complete all onboarding steps fully.
          </li>
        </ul>
      </section>

      {/* Contact Support */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Need More Help?</h2>

        <p className="text-gray-700">
          Our support team can assist with onboarding issues or profile setup.
        </p>

        <a
          href="/buyer/support/contact"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl"
        >
          Contact Support
        </a>
      </section>

      <a
        href="/buyer/support"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Support Center
      </a>
    </main>
  );
}
