


import Section from "@/components/section";
import Grid from "@/components/grid";
import FormRow from "@/components/formrow";
import Input from "@/components/input";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8">
      <Section title="General Settings">
        <Grid cols={2}>
          <FormRow label="Platform Name">
            <Input
              type="text"
              name="platformName"
              defaultValue="Funder Platform"
            />
          </FormRow>

          <FormRow label="Default Language">
            <Input
              type="text"
              name="defaultLanguage"
              defaultValue="en"
            />
          </FormRow>

          <FormRow label="Timezone">
            <Input
              type="text"
              name="timezone"
              defaultValue="Europe/Madrid"
            />
          </FormRow>

          <FormRow label="Support Email">
            <Input
              type="email"
              name="supportEmail"
              defaultValue="support@funder.com"
            />
          </FormRow>
        </Grid>
      </Section>

      <Section title="System Configuration">
        <Grid cols={2}>
          <FormRow label="Maintenance Mode">
            <Input
              type="checkbox"
              name="maintenanceMode"
            />
          </FormRow>

          <FormRow label="Enable Logs">
            <Input
              type="checkbox"
              name="enableLogs"
              defaultChecked
            />
          </FormRow>

          <FormRow label="Session Timeout (minutes)">
            <Input
              type="number"
              name="sessionTimeout"
              defaultValue={30}
            />
          </FormRow>

          <FormRow label="Max Upload Size (MB)">
            <Input
              type="number"
              name="maxUploadSize"
              defaultValue={50}
            />
          </FormRow>
        </Grid>
      </Section>

      <Section title="Branding">
        <Grid cols={2}>
          <FormRow label="Primary Color">
            <Input
              type="text"
              name="primaryColor"
              defaultValue="#1E40AF"
            />
          </FormRow>

          <FormRow label="Secondary Color">
            <Input
              type="text"
              name="secondaryColor"
              defaultValue="#64748B"
            />
          </FormRow>

          <FormRow label="Logo URL">
            <Input
              type="text"
              name="logoUrl"
              placeholder="https://example.com/logo.png"
            />
          </FormRow>

          <FormRow label="Favicon URL">
            <Input
              type="text"
              name="faviconUrl"
              placeholder="https://example.com/favicon.ico"
            />
          </FormRow>
        </Grid>
      </Section>
    </div>
  );
}
