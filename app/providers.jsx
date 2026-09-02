"use client";

import { AuthProvider } from "@/context/authcontext";

export default function Providers({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
