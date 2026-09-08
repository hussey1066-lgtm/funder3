import React from "react";
import Section from "../../../../components/section";

export default function Page() {
  return (
    <>
      <Section title="Template Categories">
        <div className="grid grid-cols-3 gap-4">
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Email Templates</h3>
            <p className="text-sm text-slate-600">
              Pre‑built email formats for system notifications and alerts.
            </p>
          </div>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">SMS Templates</h3>
            <p className="text-sm text-slate-600">
              Short message templates for urgent alerts and reminders.
            </p>
          </div>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Push Templates</h3>
            <p className="text-sm text-slate-600">
              Mobile push notification formats for real‑time updates.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
