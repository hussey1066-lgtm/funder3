"use client";

import Link from "next/link";
import { FiTrendingUp } from "react-icons/fi";

export function NeedALoanCard() {
  return (
    <Link href="/applications" className="block">
      <div className="bg-[#121A2E] border border-[#1F2A45] rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer text-center">
        <FiTrendingUp className="text-5xl mx-auto mb-6 text-[#4DA3FF]" />
        <h2 className="text-2xl font-semibold mb-4 text-white">Need a Loan</h2>
        <p className="text-gray-300">
          Start your guided loan journey — personal or business — with Funder’s intelligent application flow.
        </p>
      </div>
    </Link>
  );
}
