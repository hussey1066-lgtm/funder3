"use client";

import React, { useState, useEffect } from "react";

export default function BuyerSettingsPage() {
  const [settings, setSettings] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const saved = localStorage.getItem("buyerSettings");
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  function update(field: string, value: string) {
    const updated = { ...settings, [field]: value };
    setSettings(updated);
    localStorage.setItem("buyerSettings", JSON.stringify(updated));
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Buyer Settings</h2>
      {/* Example input */}
      <input
        type="text"
        name="companyName"
        value={settings.companyName || ""}
        onChange={(e) => update("companyName", e.target.value)}
        className="border p-2"
      />
    </div>
  );
}
