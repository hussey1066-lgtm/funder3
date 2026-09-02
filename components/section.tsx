"use client";

import { ReactNode } from "react";

interface SectionProps {
  title?: string;
  children: ReactNode;
}

export default function Section({ title, children }: SectionProps) {
  return (
    <section className="mb-6">
      {title && (
        <h2 className="text-xl font-semibold mb-3">
          {title}
        </h2>
      )}
      <div>{children}</div>
    </section>
  );
}
