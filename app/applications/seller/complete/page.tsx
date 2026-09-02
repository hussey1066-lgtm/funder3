


import Section from "@/components/section";

export default function SellerCompletePage() {
  return (
    <div className="space-y-8">
      <Section title="Application Complete">
        <div className="border rounded p-6 text-center">
          <h2 className="text-2xl font-semibold mb-4">Thank You!</h2>
          <p className="text-slate-700 mb-4">
            Your seller application has been successfully submitted. Our underwriting team will now review your information and contact you if any additional details are required.
          </p>

          <p className="text-slate-600 mb-6">
            You will receive an email confirmation shortly.
          </p>

          <button className="px-6 py-3 bg-blue-600 text-white rounded">
            Return to Dashboard
          </button>
        </div>
      </Section>
    </div>
  );
}
