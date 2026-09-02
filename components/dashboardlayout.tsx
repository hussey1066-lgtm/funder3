"use client";
import React from "react";

type DashboardLayoutProps = {
  children: React.ReactNode;
  title?: string;
};

export default function DashboardLayout({
  children,
  title = "Admin Dashboard",
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b p-4 shadow-sm">
        <h1 className="text-xl font-bold">{title}</h1>
      </header>

      <main className="p-6">{children}</main>
    </div>
  );
}
