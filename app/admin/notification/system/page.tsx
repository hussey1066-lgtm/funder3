


import Section from "@/components/section";
import Grid from "@/components/grid";

export default function SystemNotificationsPage() {
  return (
    <div className="space-y-8">
      <Section title="System Notifications">
        <p className="text-slate-700">
          Configure system‑level notifications, automated alerts, and platform messaging rules.
        </p>
      </Section>

      <Section title="Notification Categories">
        <Grid cols={3}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Critical Alerts</h3>
            <p className="text-sm text-slate-600">
              High‑priority system failures, outages, and emergency warnings.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">System Updates</h3>
            <p className="text-sm text-slate-600">
              Platform updates, maintenance windows, and version releases.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Operational Messages</h3>
            <p className="text-sm text-slate-600">
              Routine system messages and automated operational notifications.
            </p>
          </div>
        </Grid>
      </Section>

      <Section title="Actions">
        <div className="space-y-4">
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Clear System Alerts</h3>
            <p className="text-sm text-slate-600">
              Remove resolved or acknowledged system notifications.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Configure Rules</h3>
            <p className="text-sm text-slate-600">
              Manage automated triggers, escalation paths, and alert routing.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
