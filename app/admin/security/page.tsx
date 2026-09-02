


import Section from "@/components/section";
import Grid from "@/components/grid";

export default function SecurityPage() {
  return (
    <div className="space-y-8">
      <Section title="Security Settings">
        <p className="text-slate-700">
          Manage authentication, access control, encryption, and platform‑wide security policies.
        </p>
      </Section>

      <Section title="Security Modules">
        <Grid cols={3}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Authentication</h3>
            <p className="text-sm text-slate-600">
              Configure login rules, MFA, and session security.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Access Control</h3>
            <p className="text-sm text-slate-600">
              Manage roles, permissions, and admin privileges.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Encryption</h3>
            <p className="text-sm text-slate-600">
              Review data encryption policies and key rotation.
            </p>
          </div>
        </Grid>
      </Section>

      <Section title="Security Actions">
        <div className="space-y-4">
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Force Logout All Users</h3>
            <p className="text-sm text-slate-600">
              Immediately terminate all active sessions.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Regenerate API Keys</h3>
            <p className="text-sm text-slate-600">
              Issue new platform‑wide API keys for enhanced security.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
