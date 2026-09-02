
"use client";

import Section from "@/components/section";

export default function BorrowersPage() {
  return (
    <div className="space-y-8">
      <Section title="Borrowers">
        <div className="space-y-4">
          <p className="text-slate-700">
            Manage all borrower accounts, profiles, and onboarding status.
          </p>

          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Borrower List</h3>
            <p className="text-sm text-slate-600">
              (Table or list component goes here)
            </p>
          </div>
        </div>
      </Section>

      <Section title="Borrower Actions">
        <div className="space-y-4">
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-2">Create New Borrower</h3>
            <p className="text-sm text-slate-600">
              (Form or button goes here)
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
