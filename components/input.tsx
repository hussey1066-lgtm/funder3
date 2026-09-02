"use client";

interface InputProps {
  name?: string;
  type: string;
  defaultValue?: string | number;
  defaultChecked?: boolean;
  placeholder?: string;
  onChange?: (value: string) => void;
}

export default function Input({
  name,
  type,
  defaultValue,
  defaultChecked,
  placeholder,
  onChange,
}: InputProps) {
  return (
    <input
      name={name}
      type={type}
      defaultValue={defaultValue}
      defaultChecked={defaultChecked}
      placeholder={placeholder}
      onChange={(e) => onChange?.(e.target.value)}
      className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
    />
  );
}
