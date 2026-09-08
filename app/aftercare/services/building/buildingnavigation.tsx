"use client";

import React from "react";
import { FiHome, FiSettings, FiUsers, FiFileText } from "react-icons/fi";

export default function BuildingNavigation() {
  return (
    <nav className="space-y-4">
      <ul className="space-y-2">
        <li>
          <a
            href="/aftercare/services/building/home"
            className="flex items-center space-x-2 text-slate-700 hover:text-slate-900"
          >
            <FiHome />
            <span>Home</span>
          </a>
        </li>
        <li>
          <a
            href="/aftercare/services/building/settings"
            className="flex items-center space-x-2 text-slate-700 hover:text-slate-900"
          >
            <FiSettings />
            <span>Settings</span>
          </a>
        </li>
        <li>
          <a
            href="/aftercare/services/building/users"
            className="flex items-center space-x-2 text-slate-700 hover:text-slate-900"
          >
            <FiUsers />
            <span>Users</span>
          </a>
        </li>
        <li>
          <a
            href="/aftercare/services/building/reports"
            className="flex items-center space-x-2 text-slate-700 hover:text-slate-900"
          >
            <FiFileText />
            <span>Reports</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
