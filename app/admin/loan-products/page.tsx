
"use client";

import Section from "@/components/section";
import Grid from "@/components/grid";

export default function LoanProductsPage() {
  return (
    <div className="space-y-8">
      <Section title="Loan Products">
        <p className="text-slate-700">
          Manage all loan products, interest rates, terms, and eligibility criteria.
        </p>
      </Section>

      <Section title="Available Products">
        <Grid cols={2}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Standard Business Loan</h3>
            <p className="text-sm text-slate-600">
              Fixed‑rate loan for established businesses.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Startup Growth Loan</h3>
            <p className="text-sm text-slate-600">
              Flexible terms designed for early‑stage companies.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Equipment Financing</h3>
            <p className="text-sm text-slate-600">
              Finance machinery, vehicles, or specialized equipment.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Working Capital Loan</h3>
            <p className="text-sm text-slate-600">
              Short‑term liquidity support for operational needs.
            </p>
          </div>
        </Grid>
      </Section>
    </div>
  );
}
