


import Section from "@/components/section";
import Grid from "@/components/grid";

export default function NotificationTemplatesPage() {
  return (
    <div className="space-y-8">
      <Section title="Notification Templates">
        <p className="text-slate-700">
          Manage email, SMS, and in‑app notification templates used across the platform.
        </p>
      </Section>

      <Section title="Template Categories">
        <Grid cols={3}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Email Templates</h3>
            <p className="text-sm text-slate-600">
              System emails, onboarding messages, and transactional notices.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">SMS Templates</h3>
            <p className="text-sm text-slate-600">
              Short‑form alerts and verification codes.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">In‑App Templates</h3>
            <p className="text-sm text-slate-600">
              Messages displayed inside the platform UI.
            </p>
          </div>
        </Grid>
      </Section>

      <Section title="Actions">
        <div className="space-y-4">
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Create New Template</h3>
            <p className="text-sm text-slate-600">
              Add a new email, SMS, or in‑app template.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Edit Existing Templates</h3>
            <p className="text-sm text-slate-600">
              Modify content, formatting, and delivery rules.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
