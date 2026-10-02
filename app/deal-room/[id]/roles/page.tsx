


export default function DealRoomRolesAccess({ params }: any) {
  const { id } = params;

  // Demo-mode roles (replace with API later)
  const roles = {
    buyer: {
      name: "Buyer",
      description:
        "The buyer is evaluating the business, reviewing documents, communicating with the seller, and progressing through due diligence.",
      capabilities: [
        "View shared documents",
        "Send messages",
        "Schedule calls",
        "Complete checklist tasks",
        "View seller profile",
      ],
    },
    seller: {
      name: "Seller",
      description:
        "The seller provides business information, uploads documents, responds to buyer questions, and manages access permissions.",
      capabilities: [
        "Upload documents",
        "Send messages",
        "View buyer information",
        "Manage permissions",
        "Track buyer progress",
      ],
    },
  };

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Deal Room Roles & Access</h1>
        <p className="text-gray-600 text-lg">
          Overview of roles and their access levels in this deal room.
        </p>
      </header>

      {/* ROLE CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* BUYER */}
        <div className="p-10 border rounded-xl bg-white shadow-sm space-y-6">
          <h2 className="text-3xl font-bold">{roles.buyer.name}</h2>
          <p className="text-gray-700">{roles.buyer.description}</p>

          <div className="space-y-3">
            {roles.buyer.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="p-3 bg-gray-50 border rounded-xl text-gray-800"
              >
                {cap}
              </div>
            ))}
          </div>
        </div>

        {/* SELLER */}
        <div className="p-10 border rounded-xl bg-white shadow-sm space-y-6">
          <h2 className="text-3xl font-bold">{roles.seller.name}</h2>
          <p className="text-gray-700">{roles.seller.description}</p>

          <div className="space-y-3">
            {roles.seller.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="p-3 bg-gray-50 border rounded-xl text-gray-800"
              >
                {cap}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Role Comparison</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse border rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-4 text-left">Capability</th>
                <th className="border p-4 text-center">Buyer</th>
                <th className="border p-4 text-center">Seller</th>
              </tr>
            </thead>

            <tbody>
              {[
                "View documents",
                "Upload documents",
                "Send messages",
                "Schedule calls",
                "View buyer info",
                "Manage permissions",
                "Complete checklist tasks",
              ].map((cap, idx) => (
                <tr key={idx}>
                  <td className="border p-4">{cap}</td>
                  <td className="border p-4 text-center">
                    {roles.buyer.capabilities.includes(cap) ? "✔" : "—"}
                  </td>
                  <td className="border p-4 text-center">
                    {roles.seller.capabilities.includes(cap) ? "✔" : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* BACK */}
      <a
        href={`/deal-room/${id}/dashboard`}
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Deal Room Dashboard
      </a>
    </main>
  );
}
