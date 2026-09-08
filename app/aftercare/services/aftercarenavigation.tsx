import React from "react";
import Link from "next/link";
import * as Icons from "react-icons/fi";

interface AftercareCard {
  title: string;
  href: string;
  icon: keyof typeof Icons;
}

const aftercareCards: AftercareCard[] = [
  { title: "Counseling", href: "/aftercare/counseling", icon: "FiHeart" },
  { title: "Support Groups", href: "/aftercare/groups", icon: "FiUsers" },
  { title: "Resources", href: "/aftercare/resources", icon: "FiBook" },
];

export default function AftercareNavigation() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {aftercareCards.map((item) => {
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
