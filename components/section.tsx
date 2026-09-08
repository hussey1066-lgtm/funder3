"use client";

import React from "react";

interface SectionProps {
  title?: string;
  children?: React.ReactNode;
}

export default function Section({ title, children }: SectionProps) {
  return (
    <section style={{ padding: "20px", borderBottom: "1px solid #ccc" }}>
      {title && <h2>{title}</h2>}
      <div>{children}</div>
    </section>
  );
}
