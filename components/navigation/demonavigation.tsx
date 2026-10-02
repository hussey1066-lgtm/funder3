"use client";

import Link from "next/link";
import * as Icons from "react-icons/fi";

// ✅ Define card type with icon constrained to keys of Icons
type DemoCard = {
  title: string;
  href: string;
  icon: keyof typeof Icons;
};

const demoCards: DemoCard[] = [
  { title: "Dashboard", href: "/dashboard", icon: "FiHome" },
  { title: "Reports", href: "/reports", icon: "FiBarChart2" },
  { title: "Settings", href: "/settings", icon: "FiSettings" },
];

export default function DemoNavigation() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {demoCards.map((item) => {
        const Icon = Icons[item.icon];
        return (
          <Link key={item.title} href={item.href} className="block">
            <div className="border rounded p-6 flex flex-col items-center">
              <Icon className="text-3xl mb-4" />
              <h3 className="font-semibold">{item.title}</h3>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
