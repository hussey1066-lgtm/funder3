


import Section from "@/components/section";
import Grid from "@/components/grid";
import FormRow from "@/components/formrow";
import Input from "@/components/input";

export default function SellerFinancialPage() {
  return (
    <div className="space-y-8">
      <Section title="Seller Financial Information">
        <p className="text-slate-700">
          Provide financial details related to the business you are selling.
        </p>
      </Section>

      <Section title="Financial Details">
        <Grid cols={2}>
          <FormRow label="Annual Revenue (€)">
            <Input
              type="number"
              name="annualRevenue"
              placeholder="500000"
            />
          </FormRow>

          <FormRow label="Annual Profit (€)">
            <Input
              type="number"
              name="annualProfit"
              placeholder="120000"
            />
          </FormRow>

          <FormRow label="Outstanding Debts (€)">
            <Input
              type="number"
              name="outstandingDebts"
              placeholder="20000"
            />
          </FormRow>

          <FormRow label="Assets Value (€)">
            <Input
              type="number"
              name="assetsValue"
              placeholder="300000"
            />
          </FormRow>

          <FormRow label="Cash Reserves (€)">
            <Input
              type="number"
              name="cashReserves"
              placeholder="50000"
            />
          </FormRow>

          <FormRow label="Bank Name">
            <Input
              type="text"
              name="bankName"
              placeholder="Santander, BBVA, CaixaBank..."
            />
          </FormRow>
        </Grid>
      </Section>

      <Section title="Additional Financial Information">
        <Grid cols={2}>
          <FormRow label="Existing Loans (€)">
            <Input
              type="number"
              name="existingLoans"
              placeholder="0"
            />
          </FormRow>

          <FormRow label="Tax Compliance Status">
            <Input
              type="text"
              name="taxCompliance"
              placeholder="Up to date / Pending"
            />
          </FormRow>
        </Grid>
      </Section>
    </div>
  );
}
