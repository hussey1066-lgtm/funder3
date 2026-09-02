"use client";

import { ReactNode } from "react";

type ButtonType = "button" | "reset" | "submit";

interface ButtonProps {
  type?: ButtonType;
  children: ReactNode;
  onClick?: () => void;
}

export default function Button({
  type = "button",
  children,
  onClick,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="px-4 py-2 rounded bg-sky-600 text-white hover:bg-sky-700"
    >
      {children}
    </button>
  );
}
