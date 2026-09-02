"use client";

type FormRowProps = {
  label: string;
  children: React.ReactNode;
};

export default function FormRow({ label, children }: FormRowProps) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-slate-700 mb-2">
        {label}
      </label>
      <div>{children}</div>
    </div>
  );
}
