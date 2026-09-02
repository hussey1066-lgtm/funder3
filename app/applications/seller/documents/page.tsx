


import Section from "@/components/section";
import Grid from "@/components/grid";
import FormRow from "@/components/formrow";
import Input from "@/components/input";

export default function SellerDocumentsPage() {
  return (
    <div className="space-y-8">
      <Section title="Required Documents">
        <p className="text-slate-700">
          Upload all documents needed to verify your business and complete the seller application.
        </p>
      </Section>

      <Section title="Business Documents">
        <Grid cols={2}>
          <FormRow label="Business Registration Certificate">
            <Input
              type="file"
              name="registrationCertificate"
            />
          </FormRow>

          <FormRow label="Tax Compliance Certificate">
            <Input
              type="file"
              name="taxComplianceCertificate"
            />
          </FormRow>

          <FormRow label="Financial Statements (Last 2 Years)">
            <Input
              type="file"
              name="financialStatements"
            />
          </FormRow>

          <FormRow label="Profit & Loss Report">
            <Input
              type="file"
              name="profitLossReport"
            />
          </FormRow>
        </Grid>
      </Section>

      <Section title="Ownership Documents">
        <Grid cols={2}>
          <FormRow label="Proof of Ownership">
            <Input
              type="file"
              name="ownershipProof"
            />
          </FormRow>

          <FormRow label="Shareholder Agreement">
            <Input
              type="file"
              name="shareholderAgreement"
            />
          </FormRow>
        </Grid>
      </Section>

      <Section title="Additional Documents">
        <Grid cols={2}>
          <FormRow label="Business Valuation Report">
            <Input
              type="file"
              name="valuationReport"
            />
          </FormRow>

          <FormRow label="Other Supporting Documents">
            <Input
              type="file"
              name="otherDocuments"
            />
          </FormRow>
        </Grid>
      </Section>

      <Section title="Final Step">
        <div className="border rounded p-4">
          <h3 className="font-semibold mb-2">Submit Documents</h3>
          <p className="text-sm text-slate-600 mb-4">
            Once submitted, your documents will be reviewed by our underwriting team.
          </p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">
            Submit Documents
          </button>
        </div>
      </Section>
    </div>
  );
}
