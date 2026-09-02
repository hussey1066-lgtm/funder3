"use client";
import React from "react";

type CardProps = {
  title?: string;
  children: React.ReactNode;
  className?: string;
};

export default function Card({ title, children, className }: CardProps) {
  return (
    <div
      className={
        "rounded-lg border border-gray-200 bg-white shadow-sm p-4 " +
        (className ?? "")
      }
    >
      {title && <h2 className="text-lg font-semibold mb-3">{title}</h2>}
      {children}
    </div>
  );
}
