import ClientWrapper from "@/client-wrapper";
import { ReactNode } from "react";

// ✅ Explicitly type children
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <ClientWrapper>{children}</ClientWrapper>
    </>
  );
}
