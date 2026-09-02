"use client";

import { ReactNode } from "react";

interface GridProps {
  cols?: number;
  children: ReactNode;
}

export default function Grid({ cols = 1, children }: GridProps) {
  return (
    <div
      className="grid gap-4"
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
      }}
    >
      {children}
    </div>
  );
}
