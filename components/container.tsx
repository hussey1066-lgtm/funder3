"use client";
import React from "react";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Container({ children, className }: ContainerProps) {
  return (
    <div className={`max-w-6xl mx-auto px-6 py-8 ${className ?? ""}`}>
      {children}
    </div>
  );
}
