


export default function BuyerMessages() {
  const enquiries = [
    {
      id: "1",
      business: "Coffee Shop",
      seller: "Maria Lopez",
      lastMessage: "Thanks for your interest! When would you like to visit?",
      unread: true,
    },
    {
      id: "2",
      business: "Retail Store",
      seller: "Carlos Ruiz",
      lastMessage: "Happy to share financials. Let me know what you need.",
      unread: false,
    },
    {
      id: "3",
      business: "Gym",
      seller: "Ana Torres",
      lastMessage: "We can schedule a call this week.",
      unread: false,
    },
  ];

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-12">
      <h1 className="text-4xl font-bold">Messages</h1>
      <p className="text-gray-600 text-lg">
        Your conversations with sellers.
      </p>

      <div className="space-y-6">
        {enquiries.map((e) => (
          <a
            key={e.id}
            href={`/buyer/messages/${e.id}`}
            className="block border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{e.business}</h2>

              {e.unread && (
                <span className="px-3 py-1 bg-red-600 text-white text-sm rounded-full">
                  New
                </span>
              )}
            </div>

            <p className="text-gray-700 mt-2">
              <span className="font-semibold">{e.seller}:</span> {e.lastMessage}
            </p>
          </a>
        ))}
      </div>
    </main>
  );
}
