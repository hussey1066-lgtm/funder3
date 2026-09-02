


import Section from "@/components/section";
import Grid from "@/components/grid";
import FormRow from "@/components/formrow";
import Input from "@/components/input";

export default function BuyerLoanPage() {
  return (
    <div className="space-y-8">
      <Section title="Loan Details">
        <p className="text-slate-700">
          Provide details about the loan you are applying for.
        </p>
      </Section>

      <Section title="Loan Information">
        <Grid cols={2}>
          <FormRow label="Loan Amount (€)">
            <Input
              type="number"
              name="loanAmount"
              placeholder="50000"
            />
          </FormRow>

          <FormRow label="Loan Purpose">
            <Input
              type="text"
              name="loanPurpose"
              placeholder="Working capital, equipment, expansion..."
            />
          </FormRow>

          <FormRow label="Desired Term (months)">
            <Input
              type="number"
              name="loanTerm"
              placeholder="24"
            />
          </FormRow>

          <FormRow label="Preferred Interest Type">
            <Input
              type="text"
              name="interestType"
              placeholder="Fixed or Variable"
            />
          </FormRow>

          <FormRow label="Collateral Offered">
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
              placeholder="Explain why you need the loan"
            />
          </FormRow>

          <FormRow label="Expected Impact">
            <Input
              type="text"
              name="expectedImpact"
              placeholder="How will this loan help your business?"
            />
          </FormRow>
        </Grid>
      </Section>
    </div>
  );
}
