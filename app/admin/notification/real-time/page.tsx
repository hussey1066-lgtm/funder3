
"use client";

import Section from "@/components/section";
import Grid from "@/components/grid";

export default function RealTimeNotificationsPage() {
  return (
    <div className="space-y-8">
      <Section title="Real‑Time Notifications">
        <p className="text-slate-700">
          Monitor live system events, alerts, and platform‑wide notifications.
        </p>
      </Section>

      <Section title="Live Streams">
        <Grid cols={3}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">System Alerts</h3>
            <p className="text-sm text-slate-600">
              Real‑time warnings, errors, and critical system messages.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">User Events</h3>
            <p className="text-sm text-slate-600">
              Track user logins, onboarding steps, and account changes.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Loan Activity</h3>
            <p className="text-sm text-slate-600">
              Live updates on loan applications, approvals, and funding.
            </p>
          </div>
        </Grid>
      </Section>

      <Section title="Notification Actions">
        <div className="space-y-4">
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Clear Alerts</h3>
            <p className="text-sm text-slate-600">
              Remove resolved or outdated notifications.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Configure Channels</h3>
            <p className="text-sm text-slate-600">
              Manage email, SMS, and in‑app notification settings.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
