


import Section from "@/components/section";
import Grid from "@/components/grid";

export default function BuyerSummaryPage() {
  return (
    <div className="space-y-8">
      <Section title="Application Summary">
        <p className="text-slate-700">
          Review all the information you have provided before submitting your loan application.
        </p>
      </Section>

      <Section title="Business Information">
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

      <Section title="Financial Information">
        <Grid cols={2}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Monthly Revenue</h3>
            <p className="text-sm text-slate-600">€25,000</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Monthly Expenses</h3>
            <p className="text-sm text-slate-600">€15,000</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Net Profit</h3>
            <p className="text-sm text-slate-600">€10,000</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Credit Score</h3>
            <p className="text-sm text-slate-600">700</p>
          </div>
        </Grid>
      </Section>

      <Section title="Loan Details">
        <Grid cols={2}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Loan Amount</h3>
            <p className="text-sm text-slate-600">€50,000</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Loan Term</h3>
            <p className="text-sm text-slate-600">24 months</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Interest Type</h3>
            <p className="text-sm text-slate-600">Fixed</p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-1">Repayment Frequency</h3>
            <p className="text-sm text-slate-600">Monthly</p>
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
