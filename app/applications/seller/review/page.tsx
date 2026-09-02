


import Section from "@/components/section";
import Grid from "@/components/grid";

export default function SellerReviewPage() {
  return (
    <div className="space-y-8">
      <Section title="Final Review">
        <p className="text-slate-700">
          Review all details of your seller application before submitting.
        </p>
      </Section>

      <Section title="Business Overview">
        <Grid cols={2}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Business Name</h3>
            <p className="text-sm text-slate-600">Acme Corporation</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Industry</h3>
            <p className="text-sm text-slate-600">Manufacturing</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Annual Revenue</h3>
            <p className="text-sm text-slate-600">€500,000</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Employees</h3>
            <p className="text-sm text-slate-600">10</p>
          </div>
        </Grid>
      </Section>

      <Section title="Sale Overview">
        <Grid cols={2}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Asking Price</h3>
            <p className="text-sm text-slate-600">€250,000</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Reason for Sale</h3>
            <p className="text-sm text-slate-600">Retirement</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Years in Operation</h3>
            <p className="text-sm text-slate-600">5 years</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Website</h3>
            <p className="text-sm text-slate-600">https://example.com</p>
          </div>
        </Grid>
      </Section>

      <Section title="Loan Overview">
        <Grid cols={2}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Outstanding Loan Amount</h3>
            <p className="text-sm text-slate-600">€50,000</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Remaining Term</h3>
            <p className="text-sm text-slate-600">12 months</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Interest Rate</h3>
            <p className="text-sm text-slate-600">5%</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Loan Provider</h3>
            <p className="text-sm text-slate-600">Santander</p>
          </div>
        </Grid>
      </Section>

      <Section title="Documents Overview">
        <Grid cols={2}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Registration Certificate</h3>
            <p className="text-sm text-slate-600">Uploaded</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Tax Compliance Certificate</h3>
            <p className="text-sm text-slate-600">Uploaded</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Financial Statements</h3>
            <p className="text-sm text-slate-600">Uploaded</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Ownership Proof</h3>
            <p className="text-sm text-slate-600">Uploaded</p>
          </div>
        </Grid>
      </Section>

      <Section title="Final Step">
        <div className="border rounded p-4">
          <h3 className="font-semibold mb-2">Submit Application</h3>
          <p className="text-sm text-slate-600 mb-4">
            Once submitted, your application will be reviewed by our underwriting team.
          </p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">
            Submit Application
          </button>
        </div>
      </Section>
    </div>
  );
}
