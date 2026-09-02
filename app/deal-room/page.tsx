


export default function DealRoomList() {
  const rooms = [
    {
      id: "1",
      business: "Coffee Shop",
      buyer: "John Carter",
      seller: "Maria Lopez",
      status: "In Progress",
      lastUpdate: "2026-07-24",
    },
    {
      id: "2",
      business: "Retail Store",
      buyer: "Emily Stone",
      seller: "Carlos Ruiz",
      status: "Awaiting Documents",
      lastUpdate: "2026-07-22",
    },
    {
      id: "3",
      business: "Gym",
      buyer: "Michael Reyes",
      seller: "Ana Torres",
      status: "Initial Contact",
      lastUpdate: "2026-07-21",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-12">
      <h1 className="text-4xl font-bold">Deal Rooms</h1>
      <p className="text-gray-600 text-lg">Your active deal rooms.</p>

      <div className="space-y-6">
        {rooms.map((room) => (
          <a
            key={room.id}
            href={`/deal-room/${room.id}`}
            className="block border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{room.business}</h2>

              <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                {room.status}
              </span>
            </div>

            <p className="text-gray-700 mt-2">
              <span className="font-semibold">Buyer:</span> {room.buyer}
            </p>

            <p className="text-gray-700">
              <span className="font-semibold">Seller:</span> {room.seller}
            </p>

            <p className="text-gray-400 text-sm mt-2">
              Last update: {room.lastUpdate}
            </p>
          </a>
        ))}
      </div>
    </main>
  );
}
