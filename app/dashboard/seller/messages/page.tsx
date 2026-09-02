


export default function SellerMessagesInbox() {
  const messages = [
    {
      id: "1",
      buyer: "John Carter",
      business: "Coffee Shop",
      lastMessage: "Hi, I'm interested in this business. Is it still available?",
      unread: true,
      date: "2026-07-30",
    },
    {
      id: "2",
      buyer: "Emily Stone",
      business: "Retail Store",
      lastMessage: "Can you share more financial details?",
      unread: false,
      date: "2026-07-29",
    },
    {
      id: "3",
      buyer: "Michael Reyes",
      business: "Gym",
      lastMessage: "I'd like to schedule a visit this week.",
      unread: false,
      date: "2026-07-28",
    },
  ];

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-12">
      <h1 className="text-4xl font-bold">Messages</h1>
      <p className="text-gray-600 text-lg">
        Your conversations with buyers.
      </p>

      <div className="space-y-6">
        {messages.map((msg) => (
          <a
            key={msg.id}
            href={`/dashboard/seller/messages/${msg.id}`}
            className="block border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{msg.buyer}</h2>

              {msg.unread && (
                <span className="px-3 py-1 bg-red-600 text-white text-sm rounded-full">
                  New
                </span>
              )}
            </div>

            <p className="text-gray-700 mt-2">
              <span className="font-semibold">Regarding:</span> {msg.business}
            </p>

            <p className="text-gray-600 mt-1 line-clamp-2">
              {msg.lastMessage}
            </p>

            <p className="text-gray-400 text-sm mt-2">{msg.date}</p>
          </a>
        ))}
      </div>
    </main>
  );
}
