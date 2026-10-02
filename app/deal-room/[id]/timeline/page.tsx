


export default function DealRoomTimeline({ params }: any) {
  const { id } = params;

  // Demo-mode timeline (replace with API later)
  const timeline = [
    {
      date: "2026-07-20",
      events: [
        {
          type: "message",
          actor: "Buyer",
          text: "Hi, I'm interested in the business.",
          time: "10:15",
        },
        {
          type: "message",
          actor: "Seller",
          text: "Thanks for reaching out! Happy to help.",
          time: "10:18",
        },
      ],
    },
    {
      date: "2026-07-21",
      events: [
        {
          type: "event",
          actor: "System",
          text: "Seller shared financial summary.",
          time: "09:00",
        },
        {
          type: "document",
          actor: "Seller",
          text: "Uploaded: Financial Summary.xlsx",
          time: "09:01",
        },
        {
          type: "message",
          actor: "Buyer",
          text: "Can you share monthly revenue?",
          time: "11:22",
        },
      ],
    },
    {
      date: "2026-07-22",
      events: [
        {
          type: "event",
          actor: "System",
          text: "Call scheduled for July 24 at 15:00.",
          time: "14:10",
        },
      ],
    },
    {
      date: "2026-07-23",
      events: [
        {
          type: "document",
          actor: "Seller",
          text: "Uploaded: Lease Agreement.pdf",
          time: "16:45",
        },
        {
          type: "message",
          actor: "Buyer",
          text: "Looking forward to the call.",
          time: "17:10",
        },
      ],
    },
  ];

  return (
    <main className="max-w-5xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Timeline</h1>
        <p className="text-gray-600 text-lg">
          Chronological timeline of all deal room activity.
        </p>
      </header>

      {/* TIMELINE */}
      <section className="space-y-16">
        {timeline.map((day, idx) => (
          <div key={idx} className="space-y-6">
            {/* DATE HEADER */}
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-300"></div>
              <span className="text-xl font-semibold text-gray-700">
                {day.date}
              </span>
              <div className="h-px flex-1 bg-gray-300"></div>
            </div>

            {/* EVENTS */}
            <div className="space-y-10">
              {day.events.map((event, eIdx) => (
                <div key={eIdx} className="relative pl-10">
                  {/* Timeline Dot */}
                  <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-blue-600"></div>

                  {/* Event Box */}
                  <div className="p-6 border rounded-xl bg-white shadow-sm space-y-2">
                    <div className="flex justify-between">
                      <span className="font-semibold">{event.actor}</span>
                      <span className="text-gray-500 text-sm">
                        {event.time}
                      </span>
                    </div>

                    <div
                      className={`text-lg ${
                        event.type === "message"
                          ? "text-gray-800"
                          : event.type === "document"
                          ? "text-blue-600 font-semibold"
                          : "text-green-700 font-semibold"
                      }`}
                    >
                      {event.text}
                    </div>

                    {/* Type Badge */}
                    <span
                      className={`px-3 py-1 text-sm rounded-full ${
                        event.type === "message"
                          ? "bg-gray-200 text-gray-800"
                          : event.type === "document"
                          ? "bg-blue-600 text-white"
                          : "bg-green-600 text-white"
                      }`}
                    >
                      {event.type.charAt(0).toUpperCase() +
                        event.type.slice(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* BACK */}
      <a
        href={`/deal-room/${id}/dashboard`}
        className="block text-gray-600 underline text-sm text-center"
      >
        Back to Deal Room Dashboard
      </a>
    </main>
  );
}
