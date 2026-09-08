import React from "react";
import Section from "../../../components/section";
import Grid from "../../../components/grid";

export default function Page() {
  return (
    <Section title="Compliance">
      <Grid cols={2}>
        <div className="border rounded p-4">
          <h3 className="font-semibold mb-2">Compliance item 1</h3>
          <p className="text-sm text-slate-600">
            Details about compliance requirement 1.
          </p>
        </div>
        <div className="border rounded p-4">
          <h3 className="font-semibold mb-2">Compliance item 2</h3>
          <p className="text-sm text-slate-600">
            Details about compliance requirement 2.
          </p>
        </div>
      </Grid>
    </Section>
  );
}
