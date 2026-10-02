"use client";

import { createContext, useState, ReactNode } from "react";

// ✅ Create context with proper typing
type AuthContextType = {
  user: any;
  setUser: React.Dispatch<React.SetStateAction<any>>;
  logout: () => void;
};

export const authcontext = createContext<AuthContextType | null>(null);

// ✅ Explicitly type children
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(null);

  const logout = () => {
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    setUser,
    logout,
  };

  return (
    <authcontext.Provider value={value}>
      {children}
    </authcontext.Provider>
  );
}
