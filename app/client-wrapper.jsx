"use client";

import Providers from "./providers.jsx";

export default function ClientWrapper({ children }) {
  return <Providers>{children}</Providers>;
}
