


import Section from "@/components/section";
import Grid from "@/components/grid";
import FormRow from "@/components/formrow";
import Input from "@/components/input";

export default function BuyerFinancialPage() {
  return (
    <div className="space-y-8">
      <Section title="Financial Information">
        <p className="text-slate-700">
          Provide financial details required to assess your loan eligibility.
        </p>
      </Section>

      <Section title="Financial Details">
        <Grid cols={2}>
          <FormRow label="Monthly Revenue (€)">
            <Input
              type="number"
              name="monthlyRevenue"
              placeholder="25000"
            />
          </FormRow>

          <FormRow label="Monthly Expenses (€)">
            <Input
              type="number"
              name="monthlyExpenses"
              placeholder="15000"
            />
          </FormRow>

          <FormRow label="Net Profit (€)">
            <Input
              type="number"
              name="netProfit"
              placeholder="10000"
            />
          </FormRow>

          <FormRow label="Existing Loan Amount (€)">
            <Input
              type="number"
              name="existingLoanAmount"
              placeholder="0"
            />
          </FormRow>

          <FormRow label="Credit Score">
            <Input
              type="number"
              name="creditScore"
              placeholder="700"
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
          <FormRow label="Cash Reserves (€)">
            <Input
              type="number"
              name="cashReserves"
              placeholder="50000"
            />
          </FormRow>

          <FormRow label="Outstanding Debts (€)">
            <Input
              type="number"
              name="outstandingDebts"
              placeholder="20000"
            />
          </FormRow>
        </Grid>
      </Section>
    </div>
  );
}
