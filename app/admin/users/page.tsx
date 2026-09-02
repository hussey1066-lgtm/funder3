


import Section from "@/components/section";
import Grid from "@/components/grid";

export default function UsersPage() {
  return (
    <div className="space-y-8">
      <Section title="Users">
        <p className="text-slate-700">
          Manage all platform users, roles, permissions, and account status.
        </p>
      </Section>

      <Section title="User Categories">
        <Grid cols={3}>
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Borrowers</h3>
            <p className="text-sm text-slate-600">
              Individuals or businesses applying for loans.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Admins</h3>
            <p className="text-sm text-slate-600">
              Platform administrators with elevated permissions.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Partners</h3>
            <p className="text-sm text-slate-600">
              External service providers and integration accounts.
            </p>
          </div>
        </Grid>
      </Section>

      <Section title="User Actions">
        <div className="space-y-4">
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Create New User</h3>
            <p className="text-sm text-slate-600">
              Add a new borrower, admin, or partner account.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Manage Roles</h3>
            <p className="text-sm text-slate-600">
              Assign or update user permissions and access levels.
            </p>
          </div>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Deactivate Accounts</h3>
            <p className="text-sm text-slate-600">
              Disable or suspend user access when required.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
