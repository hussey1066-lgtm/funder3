import React from "react";
import Section from "../../../../components/section";
import Grid from "../../../../components/grid";

export default function Page() {
  return (
    <Section title="Live Streams">
      <Grid cols={3}>
        <div className="border rounded p-4">
          <h3 className="font-semibold mb-2">System Alerts</h3>
          <p className="text-sm text-slate-600">
            Real‑time alerts streamed directly from the system.
          </p>
        </div>
        <div className="border rounded p-4">
          <h3 className="font-semibold mb-2">User Activity</h3>
          <p className="text-sm text-slate-600">
            Live updates on user actions and notifications.
          </p>
        </div>
        <div className="border rounded p-4">
          <h3 className="font-semibold mb-2">Service Updates</h3>
          <p className="text-sm text-slate-600">
            Ongoing service changes and maintenance updates.
          </p>
        </div>
      </Grid>
    </Section>
  );
}
