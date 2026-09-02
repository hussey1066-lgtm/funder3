"use client";



import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ChatPageContent() {
  const params = useSearchParams();
  const intent = params.get("intent");

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">chat</h1>

      <div className="bg-white p-6 rounded-xl shadow-xl">
        <p className="text-lg mb-4">
          welcome to funder chat
        </p>

        {intent && (
          <p className="text-gray-700 mb-4">
            intent: <strong>{intent}</strong>
          </p>
        )}

        <p className="text-gray-600">
          how can i help you today?
        </p>
      </div>
    </main>
  );
}

export default function ChatPage() {
  return (
    <Suspense>
      <ChatPageContent />
    </Suspense>
  );
}
