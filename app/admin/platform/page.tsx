
"use client";

import Section from "@/components/section";
import Grid from "@/components/grid";
import FormRow from "@/components/formrow";
import Input from "@/components/input";

export default function PlatformSettingsPage() {
  return (
    <div className="space-y-8">
      <Section title="Platform Settings">
        <Grid cols={2}>
          <FormRow label="Platform Name">
            <Input
              type="text"
              name="platformName"
              defaultValue="Funder.com"
            />
          </FormRow>

          <FormRow label="Default Currency">
            <Input
              type="text"
              name="defaultCurrency"
              defaultValue="EUR"
            />
          </FormRow>

          <FormRow label="Support Email">
            <Input
              type="email"
              name="supportEmail"
              defaultValue="support@funder.com"
            />
          </FormRow>

          <FormRow label="Max Loan Amount (€)">
            <Input
              type="number"
              name="maxLoanAmount"
              defaultValue={500000}
            />
          </FormRow>

          <FormRow label="Min Loan Amount (€)">
            <Input
              type="number"
              name="minLoanAmount"
              defaultValue={5000}
            />
          </FormRow>

          <FormRow label="Auto‑Decision Engine">
            <Input
              type="checkbox"
              name="autoDecisionEngine"
              defaultChecked
            />
          </FormRow>

          <FormRow label="Maintenance Mode">
            <Input
              type="checkbox"
              name="maintenanceMode"
            />
          </FormRow>

          <FormRow label="KYC Provider API Key">
            <Input
              type="password"
              name="kycApiKey"
              placeholder="••••••••••••"
            />
          </FormRow>

          <FormRow label="AML Provider API Key">
            <Input
              type="password"
              name="amlApiKey"
              placeholder="••••••••••••"
            />
          </FormRow>

          <FormRow label="Email Service Provider">
            <Input
              type="text"
              name="emailProvider"
              defaultValue="SendGrid"
            />
          </FormRow>
        </Grid>
      </Section>
    </div>
  );
}
