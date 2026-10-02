


export default function DealRoomMessagingThread({ params }: any) {
  const id = params?.id ?? null;
  const threadId = params?.threadId ?? null;

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Message Thread</h1>
        <p className="text-gray-600 text-lg">
          Deal Room ID: {id} — Thread: {threadId}
        </p>
      </header>

      <section className="space-y-6">
        <div className="p-6 border rounded-xl bg-white shadow-sm">
          <p className="text-gray-800">
            This is a placeholder thread viewer. Replace with real messages later.
          </p>
        </div>
      </section>

      <a
        href={`/deal-room/${id}/messages`}
        className="block text-gray-600 underline text-sm text-center"
      >
        Back to Messages
      </a>
    </main>
  );
}
