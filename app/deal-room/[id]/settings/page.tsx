"use client";

import { useState } from "react";

// ✅ Define settings types
type GeneralSettings = {
  notifications: boolean;
  darkMode: boolean;
};

type PrivacySettings = {
  shareProfile: boolean;
  showActivity: boolean;
};

type Settings = {
  general: GeneralSettings;
  privacy: PrivacySettings;
};

export default async function DealRoomSettings({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [settings, setSettings] = useState<Settings>({
    general: {
      notifications: true,
      darkMode: false,
    },
    privacy: {
      shareProfile: false,
      showActivity: true,
    },
  });

  // ✅ toggle with section narrowing
  function toggle(
    section: keyof Settings,
    field: keyof GeneralSettings | keyof PrivacySettings
  ) {
    setSettings((prev) => {
      if (section === "general") {
        const typedField = field as keyof GeneralSettings;
        return {
          ...prev,
          general: {
            ...prev.general,
            [typedField]: !prev.general[typedField],
          },
        };
      } else {
        const typedField = field as keyof PrivacySettings;
        return {
          ...prev,
          privacy: {
            ...prev.privacy,
            [typedField]: !prev.privacy[typedField],
          },
        };
      }
    });
  }

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-gray-600">Manage settings for deal room {id}.</p>
      </header>

      {/* General Settings */}
      <section className="p-6 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">General</h2>
        {Object.keys(settings.general).map((field) => {
          const typedField = field as keyof GeneralSettings;
          return (
            <div
              key={field}
              className="flex justify-between items-center p-4 bg-gray-50 border rounded-xl shadow-sm"
            >
              <span className="text-gray-800">{field}</span>
              <button
                onClick={() => toggle("general", typedField)}
                className={`px-6 py-2 rounded-xl font-semibold shadow ${
                  settings.general[typedField]
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {settings.general[typedField] ? "Enabled" : "Disabled"}
              </button>
            </div>
          );
        })}
      </section>

      {/* Privacy Settings */}
      <section className="p-6 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">Privacy</h2>
        {Object.keys(settings.privacy).map((field) => {
          const typedField = field as keyof PrivacySettings;
          return (
            <div
              key={field}
              className="flex justify-between items-center p-4 bg-gray-50 border rounded-xl shadow-sm"
            >
              <span className="text-gray-800">{field}</span>
              <button
                onClick={() => toggle("privacy", typedField)}
                className={`px-6 py-2 rounded-xl font-semibold shadow ${
                  settings.privacy[typedField]
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {settings.privacy[typedField] ? "Enabled" : "Disabled"}
              </button>
            </div>
          );
        })}
      </section>
    </main>
  );
}
