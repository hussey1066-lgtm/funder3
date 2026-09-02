
"use client";

import Section from "@/components/section";
import Grid from "@/components/grid";

export default function CompliancePage() {
  return (
    <div className="space-y-8">
      <Section title="Compliance Overview">
        <p className="text-slate-700">
          Review and manage compliance requirements, KYC/AML checks, and regulatory reporting.
        </p>
      </Section>

      <Section title="Compliance Modules">
        <Grid cols={3}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">KYC Verification</h3>
            <p className="text-sm text-slate-600">
              Manage Know Your Customer verification workflows.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">AML Screening</h3>
            <p className="text-sm text-slate-600">
              Anti‑Money Laundering checks and risk scoring.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Regulatory Reports</h3>
            <p className="text-sm text-slate-600">
              Generate and export compliance reports.
            </p>
          </div>
        </Grid>
      </Section>

      <Section title="Compliance Actions">
        <div className="space-y-4">
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Audit Logs</h3>
            <p className="text-sm text-slate-600">
              View system‑wide compliance audit logs.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Risk Alerts</h3>
            <p className="text-sm text-slate-600">
              Monitor and respond to compliance alerts.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
