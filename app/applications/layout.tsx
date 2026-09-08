import React, { ReactNode } from "react";
import ClientWrapper from "@/client-wrapper";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <ClientWrapper>
      {children}
    </ClientWrapper>
  );
}
