import React from "react";
import Link from "next/link";
import * as Icons from "react-icons/fi";

interface AgentCard {
  title: string;
  href: string;
  icon: keyof typeof Icons;
}

const agentsCards: AgentCard[] = [
  { title: "Agent Profiles", href: "/agents/profiles", icon: "FiUser" },
  { title: "Assignments", href: "/agents/assignments", icon: "FiClipboard" },
  { title: "Reports", href: "/agents/reports", icon: "FiFileText" },
];

export default function AgentsNavigation() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {agentsCards.map((item) => {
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
