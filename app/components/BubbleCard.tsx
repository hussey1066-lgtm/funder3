"use client";

import React from "react";

type BubbleCardProps = {
  title: string;
  link: string;
  onSelect: (bubble: { title: string; link: string }) => void;
};

export default function BubbleCard({ title, link, onSelect }: BubbleCardProps) {
  return (
    <div
      onClick={() => onSelect({ title, link })}
      className="cursor-pointer border rounded p-4 hover:bg-gray-100"
    >
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-sm text-blue-600">{link}</p>
    </div>
  );
}
