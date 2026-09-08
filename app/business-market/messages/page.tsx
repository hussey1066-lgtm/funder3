"use client";

import React from "react";
import businessMessages from "@/data/businessMessages.json";
import { BusinessMessageThread } from "@/types/businessMessages";

export default function BusinessMessagesPage() {
  const businessEmail = "businessA@example.com"; // replace with logged-in business email

  const myThreads: BusinessMessageThread[] = businessMessages.filter(
    (msg) => msg.businessEmail === businessEmail
  );

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">My Message Threads</h2>
      {myThreads.length === 0 ? (
        <p>No threads found for {businessEmail}</p>
      ) : (
        <div className="space-y-6">
          {myThreads.map((thread) => (
            <div key={thread.id} className="border rounded p-4">
              <p className="font-semibold">Investor ID: {thread.investorId}</p>
              <p>{thread.message}</p>
              <div className="mt-3 space-y-2">
                {thread.messages?.map((m, idx) => (
                  <div key={idx} className="border-t pt-2">
                    <p className="font-semibold">{m.sender}</p>
                    <p>{m.message}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
