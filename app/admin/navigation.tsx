import React from "react";
import * as Icons from "react-icons/fi";

interface NavItem {
  title: string;
  href: string;
  icon: keyof typeof Icons;
}

const navItems: NavItem[] = [
  { title: "Dashboard", href: "/admin/dashboard", icon: "FiHome" },
  { title: "Users", href: "/admin/users", icon: "FiUsers" },
  { title: "Settings", href: "/admin/settings", icon: "FiSettings" },
];

export default function AdminNavigation() {
  return (
    <nav className="grid grid-cols-1 gap-4">
      {navItems.map((item) => {
        const Icon = Icons[item.icon] as React.ComponentType<{ className?: string }>;

        return (
          <a key={item.title} href={item.href} className="block p-4 border rounded flex items-center gap-2">
            <Icon className="text-2xl" />
            <span className="font-medium">{item.title}</span>
          </a>
        );
      })}
    </nav>
  );
}
