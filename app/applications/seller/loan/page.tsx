


import Section from "@/components/section";
import Grid from "@/components/grid";
import FormRow from "@/components/formrow";
import Input from "@/components/input";

export default function SellerLoanPage() {
  return (
    <div className="space-y-8">
      <Section title="Loan Details for Seller">
        <p className="text-slate-700">
          Provide details about the loan associated with the business you are selling.
        </p>
      </Section>

      <Section title="Loan Information">
        <Grid cols={2}>
          <FormRow label="Outstanding Loan Amount (€)">
            <Input
              type="number"
              name="outstandingLoanAmount"
              placeholder="50000"
            />
          </FormRow>

          <FormRow label="Remaining Term (months)">
            <Input
              type="number"
              name="remainingTerm"
              placeholder="12"
            />
          </FormRow>

          <FormRow label="Interest Rate (%)">
            <Input
              type="number"
              name="interestRate"
              placeholder="5"
            />
          </FormRow>

          <FormRow label="Loan Provider">
            <Input
              type="text"
              name="loanProvider"
              placeholder="Santander, BBVA, CaixaBank..."
            />
          </FormRow>

          <FormRow label="Collateral">
            <Input
              type="text"
              name="collateral"
              placeholder="Optional"
            />
          </FormRow>

          <FormRow label="Repayment Frequency">
            <Input
              type="text"
              name="repaymentFrequency"
              placeholder="Monthly, Quarterly..."
            />
          </FormRow>
        </Grid>
      </Section>

      <Section title="Additional Loan Information">
        <Grid cols={2}>
          <FormRow label="Reason for Loan">
            <Input
              type="text"
              name="loanReason"
              placeholder="Explain why the loan was taken"
            />
          </FormRow>

          <FormRow label="Impact on Sale">
            <Input
              type="text"
              name="loanImpact"
              placeholder="Describe how the loan affects the business sale"
            />
          </FormRow>
        </Grid>
      </Section>
    </div>
  );
}
