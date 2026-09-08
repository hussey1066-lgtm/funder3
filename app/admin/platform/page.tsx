import React from "react";
import Section from "../../../components/section";
import Grid from "../../../components/grid";
import FormRow from "../../../components/form-row";
import Input from "../../../components/input";

export default function Page() {
  return (
    <Section title="Configuration">
      <Grid cols={2}>
        <FormRow>
          <label className="block font-medium mb-1">API Key</label>
          <Input type="text" placeholder="Enter API key" />
        </FormRow>
        <FormRow>
          <label className="block font-medium mb-1">Platform URL</label>
          <Input type="text" placeholder="Enter platform URL" />
        </FormRow>
      </Grid>
    </Section>
  );
}
