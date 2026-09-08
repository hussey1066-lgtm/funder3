import React, { ReactNode } from "react";

interface GridProps {
  children: ReactNode;
  cols?: number;
}

export default function Grid({ children, cols = 1 }: GridProps) {
  return (
    <div className={`grid grid-cols-${cols} gap-4`}>
      {children}
    </div>
  );
}
