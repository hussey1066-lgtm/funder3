import React from "react";
import Section from "../../../components/section";
import Grid from "../../../components/grid";

export default function Page() {
  return (
    <Section title="Loan Products">
      <Grid cols={3}>
        <div className="border rounded p-4">
          <h3 className="font-semibold mb-2">Loan product A</h3>
          <p className="text-sm text-slate-600">
            Details about loan product A.
          </p>
        </div>
        <div className="border rounded p-4">
          <h3 className="font-semibold mb-2">Loan product B</h3>
          <p className="text-sm text-slate-600">
            Details about loan product B.
          </p>
        </div>
        <div className="border rounded p-4">
          <h3 className="font-semibold mb-2">Loan product C</h3>
          <p className="text-sm text-slate-600">
            Details about loan product C.
          </p>
        </div>
      </Grid>
    </Section>
  );
}
