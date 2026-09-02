


import Section from "@/components/section";
import Grid from "@/components/grid";
import FormRow from "@/components/formrow";
import Input from "@/components/input";

export default function BuyerBusinessPage() {
  return (
    <div className="space-y-8">
      <Section title="Business Information">
        <p className="text-slate-700">
          Provide details about the business you are applying for funding with.
        </p>
      </Section>

      <Section title="Business Details">
        <Grid cols={2}>
          <FormRow label="Business Name">
            <Input
              type="text"
              name="businessName"
              placeholder="Acme Corporation"
            />
          </FormRow>

          <FormRow label="Industry">
            <Input
              type="text"
              name="industry"
              placeholder="Manufacturing, Retail, Services..."
            />
          </FormRow>

          <FormRow label="Annual Revenue (€)">
            <Input
              type="number"
              name="annualRevenue"
              placeholder="500000"
            />
          </FormRow>

          <FormRow label="Number of Employees">
            <Input
              type="number"
              name="employees"
              placeholder="10"
            />
          </FormRow>

          <FormRow label="Business Registration Number">
            <Input
              type="text"
              name="registrationNumber"
              placeholder="ES12345678"
            />
          </FormRow>

          <FormRow label="Business Address">
            <Input
              type="text"
              name="businessAddress"
              placeholder="Street, City, Country"
            />
          </FormRow>
        </Grid>
      </Section>

      <Section title="Additional Information">
        <Grid cols={2}>
          <FormRow label="Years in Operation">
            <Input
              type="number"
              name="yearsInOperation"
              placeholder="5"
            />
          </FormRow>

          <FormRow label="Website">
            <Input
              type="text"
              name="website"
              placeholder="https://example.com"
            />
          </FormRow>
        </Grid>
      </Section>
    </div>
  );
}
