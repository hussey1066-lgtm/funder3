


import Section from "@/components/section";
import Grid from "@/components/grid";

export default function PaymentsPage() {
  return (
    <div className="space-y-8">
      <Section title="Payments">
        <p className="text-slate-700">
          Manage payouts, incoming payments, settlement cycles, and transaction monitoring.
        </p>
      </Section>

      <Section title="Payment Modules">
        <Grid cols={3}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Incoming Payments</h3>
            <p className="text-sm text-slate-600">
              Track loan repayments, deposits, and customer transactions.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Outgoing Payouts</h3>
            <p className="text-sm text-slate-600">
              Manage disbursements, partner payouts, and scheduled transfers.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Settlement Cycles</h3>
            <p className="text-sm text-slate-600">
              Configure settlement frequency, batching, and reconciliation rules.
            </p>
          </div>
        </Grid>
      </Section>

      <Section title="Actions">
        <div className="space-y-4">
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Initiate Manual Payout</h3>
            <p className="text-sm text-slate-600">
              Trigger a one‑off payout to a borrower or partner.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Review Failed Transactions</h3>
            <p className="text-sm text-slate-600">
              Investigate and resolve payment failures or exceptions.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
