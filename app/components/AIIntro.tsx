"use client";

import React from "react";

type AIIntroProps = {
  onFreeze: () => void;
  onUnfreeze: () => void;
};

export default function AIIntro({ onFreeze, onUnfreeze }: AIIntroProps) {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">AI Intro Component</h2>
      <button
        onClick={onFreeze}
        className="bg-red-500 text-white px-4 py-2 rounded mr-2"
      >
        Freeze
      </button>
      <button
        onClick={onUnfreeze}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Unfreeze
      </button>
    </div>
  );
}
