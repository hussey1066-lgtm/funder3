


export default function DealRoomSplit({ params }) {
  const { id } = params;

  // Demo data
  const rooms = {
    "1": {
      business: "Coffee Shop",
      buyer: {
        name: "John Carter",
        messages: [
          { from: "buyer", text: "Hi, I'm interested in the business." },
          { from: "seller", text: "Thanks for reaching out!" },
          { from: "buyer", text: "Can you share monthly revenue?" },
        ],
        status: "Reviewing financials",
      },
      seller: {
        name: "Maria Lopez",
        messages: [
          { from: "buyer", text: "Hi, I'm interested in the business." },
          { from: "seller", text: "Thanks for reaching out!" },
          { from: "buyer", text: "Can you share monthly revenue?" },
        ],
        status: "Responding to buyer",
      },
      timeline: [
        { label: "Buyer Enquiry", date: "2026-07-20" },
        { label: "Seller Response", date: "2026-07-21" },
        { label: "Financials Shared", date: "2026-07-22" },
        { label: "Call Scheduled", date: "2026-07-24" },
      ],
    },
  };

  const room = rooms[id];

  if (!room) {
    return (
      <main className="max-w-4xl mx-auto p-10">
        <h1 className="text-3xl font-bold">Deal Room Not Found</h1>
        <p className="text-gray-600 mt-4">This deal room does not exist.</p>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto py-20 px-6 space-y-16">

      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room — Split View</h1>
        <p className="text-gray-600 text-lg">
          Buyer vs Seller split‑view deal room (demo mode).
        </p>
      </header>

      {/* SPLIT VIEW */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* BUYER SIDE */}
        <div className="p-8 border rounded-xl bg-white shadow space-y-8">
          <h2 className="text-2xl font-bold">Buyer View</h2>

          <p className="text-gray-700">
            <span className="font-semibold">Buyer:</span> {room.buyer.name}
          </p>

          <p className="text-blue-600 font-semibold">
            Status: {room.buyer.status}
          </p>

          <h3 className="text-xl font-semibold mt-6">Messages</h3>
          <div className="space-y-4">
            {room.buyer.messages.map((m, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl max-w-xl ${
                  m.from === "buyer"
                    ? "bg-blue-600 text-white ml-auto"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
        </div>

        {/* SELLER SIDE */}
        <div className="p-8 border rounded-xl bg-white shadow space-y-8">
          <h2 className="text-2xl font-bold">Seller View</h2>

          <p className="text-gray-700">
            <span className="font-semibold">Seller:</span> {room.seller.name}
          </p>

          <p className="text-blue-600 font-semibold">
            Status: {room.seller.status}
          </p>

          <h3 className="text-xl font-semibold mt-6">Messages</h3>
          <div className="space-y-4">
            {room.seller.messages.map((m, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl max-w-xl ${
                  m.from === "seller"
                    ? "bg-blue-600 text-white ml-auto"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* TIMELINE */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Shared Timeline</h2>

        <div className="space-y-4">
          {room.timeline.map((t, idx) => (
            <div
              key={idx}
              className="p-4 border rounded-lg bg-gray-50 shadow-sm flex justify-between"
            >
              <span className="font-semibold">{t.label}</span>
              <span className="text-gray-600">{t.date}</span>
            </div>
          ))}
        </div>
      </section>

      {/* BACK */}
      <a
        href="/deal-room"
        className="block text-gray-600 underline text-sm text-center"
      >
        Back to Deal Rooms
      </a>
    </main>
  );
}
      
