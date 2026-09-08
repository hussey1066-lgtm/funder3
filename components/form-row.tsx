import React, { ReactNode } from "react";

interface FormRowProps {
  children: ReactNode;
}

export default function FormRow({ children }: FormRowProps) {
  return <div className="mb-4">{children}</div>;
}
