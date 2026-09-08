"use client";

import React from "react";

export default function Page({ params }: { params: any }) {
  const { id } = params as { id: string };

  // Demo threads (replace with your real data)
  const threads = [
    { id: "1", subject: "Funding enquiry" },
    { id: "2", subject: "Partnership proposal" },
  ];

  const thread = threads.find((t) => t.id === id);

  if (!thread) {
    return <div className="p-6">Message thread not found</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Thread {thread.id}</h2>
      <p>{thread.subject}</p>
    </div>
  );
}
