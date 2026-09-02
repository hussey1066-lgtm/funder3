"use client";

import { businessMarketCards } from "./businessmarketcards";
import Link from "next/link";
import * as Icons from "react-icons/fi";

export default function BusinessMarketNavigation() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {businessMarketCards.map((item) => {
        const Icon = Icons[item.icon];

        return (
          <Link key={item.title} href={item.href} className="block">
            <div className="bg-[#121a2e] border border-[#1f2a45] rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer text-center">
              <Icon className="text-5xl mx-auto mb-6 text-[#4da3ff]" />
              <h2 className="text-2xl font-semibold mb-4 text-white">{item.title}</h2>
              <p className="text-gray-300">{item.description}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
