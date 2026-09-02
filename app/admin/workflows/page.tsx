


import Section from "@/components/section";
import Grid from "@/components/grid";

export default function WorkflowsPage() {
  return (
    <div className="space-y-8">
      <Section title="Workflows">
        <p className="text-slate-700">
          Manage automated workflows, triggers, and multi‑step operational processes.
        </p>
      </Section>

      <Section title="Workflow Categories">
        <Grid cols={3}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Loan Application Flow</h3>
            <p className="text-sm text-slate-600">
              Steps for borrower onboarding, document collection, and approval.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Compliance Flow</h3>
            <p className="text-sm text-slate-600">
              Automated KYC/AML checks and regulatory validation.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Payment Flow</h3>
            <p className="text-sm text-slate-600">
              Disbursement, settlement, and reconciliation processes.
            </p>
          </div>
        </Grid>
      </Section>

      <Section title="Workflow Actions">
        <div className="space-y-4">
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Create New Workflow</h3>
            <p className="text-sm text-slate-600">
              Build a new automated process with triggers and steps.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Edit Existing Workflows</h3>
            <p className="text-sm text-slate-600">
              Modify workflow logic, conditions, and automation rules.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Run Workflow Diagnostics</h3>
            <p className="text-sm text-slate-600">
              Test workflow execution and identify bottlenecks.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
