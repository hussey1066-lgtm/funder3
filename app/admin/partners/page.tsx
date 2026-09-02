


import Section from "@/components/section";
import Grid from "@/components/grid";

export default function PartnersPage() {
  return (
    <div className="space-y-8">
      <Section title="Partners">
        <p className="text-slate-700">
          Manage integrations, external service providers, and business partnerships.
        </p>
      </Section>

      <Section title="Partner Categories">
        <Grid cols={3}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">KYC Providers</h3>
            <p className="text-sm text-slate-600">
              Identity verification and compliance partners.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">AML Providers</h3>
            <p className="text-sm text-slate-600">
              Anti‑Money Laundering screening and risk scoring services.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Payment Gateways</h3>
            <p className="text-sm text-slate-600">
              Transaction processing and payout partners.
            </p>
          </div>
        </Grid>
      </Section>

      <Section title="Partner Actions">
        <div className="space-y-4">
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Add New Partner</h3>
            <p className="text-sm text-slate-600">
              Register a new integration or external provider.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Manage API Keys</h3>
            <p className="text-sm text-slate-600">
              Update authentication keys and connection settings.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
