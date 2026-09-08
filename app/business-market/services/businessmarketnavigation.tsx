import React from "react";
import Link from "next/link";
import * as Icons from "react-icons/fi";

interface BusinessMarketCard {
  title: string;
  href: string;
  icon: keyof typeof Icons;
}

const businessMarketCards: BusinessMarketCard[] = [
  { title: "Opportunities", href: "/business-market/opportunities", icon: "FiBriefcase" },
  { title: "Messages", href: "/business-market/messages", icon: "FiMail" },
  { title: "Investors", href: "/business-market/investors", icon: "FiUsers" },
];

export default function BusinessMarketNavigation() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {businessMarketCards.map((item) => {
        const Icon = Icons[item.icon] as React.ComponentType<{ className?: string }>;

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
