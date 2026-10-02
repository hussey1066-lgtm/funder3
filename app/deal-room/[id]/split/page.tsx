"use client";

type Message = {
  from: string;
  text: string;
};

type Party = {
  name: string;
  messages: Message[];
  status: string;
};

type TimelineItem = {
  label: string;
  date: string;
};

type Room = {
  business: string;
  buyer: Party;
  seller: Party;
  timeline: TimelineItem[];
};

type Rooms = {
  [key: string]: Room;
};

export default async function DealRoomSplit({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // ✅ Demo data
  const rooms: Rooms = {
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

  // ✅ Explicitly typed indexing
  const room = rooms[id as keyof Rooms];

  if (!room) {
    return (
      <main className="max-w-4xl mx-auto p-10">
        <h1 className="text-3xl font-bold">Deal Room Not Found</h1>
        <p className="text-gray-600 mt-4">This deal room does not exist.</p>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-10">
      <header>
        <h1 className="text-4xl font-bold">{room.business}</h1>
        <p className="text-gray-600">Deal room {id}</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="p-6 border rounded-xl bg-white shadow space-y-4">
          <h2 className="text-2xl font-bold">Buyer: {room.buyer.name}</h2>
          <p>Status: {room.buyer.status}</p>
          <div className="space-y-2">
            {room.buyer.messages.map((m, idx) => (
              <p key={idx} className="text-gray-700">
                <strong>{m.from}:</strong> {m.text}
              </p>
            ))}
          </div>
        </div>

        <div className="p-6 border rounded-xl bg-white shadow space-y-4">
          <h2 className="text-2xl font-bold">Seller: {room.seller.name}</h2>
          <p>Status: {room.seller.status}</p>
          <div className="space-y-2">
            {room.seller.messages.map((m, idx) => (
              <p key={idx} className="text-gray-700">
                <strong>{m.from}:</strong> {m.text}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="p-6 border rounded-xl bg-white shadow space-y-4">
        <h2 className="text-2xl font-bold">Timeline</h2>
        {room.timeline.map((t, idx) => (
          <p key={idx} className="text-gray-700">
            {t.label} — {t.date}
          </p>
        ))}
      </section>
    </main>
  );
}
