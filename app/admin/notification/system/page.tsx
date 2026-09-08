import React from "react";
import Section from "../../../../components/section";

export default function Page() {
  return (
    <>
      <Section title="Notification Categories">
        <div className="grid grid-cols-3 gap-4">
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Critical Alerts</h3>
            <p className="text-sm text-slate-600">
              System‑wide issues that require immediate attention.
            </p>
          </div>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">System Notifications</h3>
            <p className="text-sm text-slate-600">
              Updates about scheduled maintenance or feature changes.
            </p>
          </div>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">User Messages</h3>
            <p className="text-sm text-slate-600">
              Direct communications and alerts targeted at individual users.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
