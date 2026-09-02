"use client";

import { createContext, useState } from "react";

export const authcontext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  return (
    <authcontext.Provider value={{ user, setUser }}>
      {children}
    </authcontext.Provider>
  );
}
