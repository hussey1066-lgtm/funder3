


export default function DealRoomComplianceCenter({ params }) {
  const { id } = params;

  // Demo-mode compliance data (replace with API later)
  const compliance = {
    nda: {
      buyerSigned: true,
      sellerSigned: true,
      lastUpdated: "2026-07-23 17:20",
    },
    verification: {
      buyerVerified: true,
      sellerVerified: true,
      lastUpdated: "2026-07-23 17:22",
    },
    documents: [
      { name: "Financial Summary.xlsx", compliant: true },
      { name: "Lease Agreement.pdf", compliant: true },
      { name: "Employee List.pdf", compliant: false },
    ],
    permissions: {
      buyerCanViewDocuments: true,
      sellerCanUploadDocuments: true,
      buyerCanSendMessages: true,
      sellerCanSendMessages: true,
    },
    activity: {
      suspiciousEvents: 1,
      lastEvent: "Buyer attempted to access restricted document",
      lastEventTime: "2026-07-23 17:05",
    },
    riskFlags: [
      { level: "medium", text: "Employee List missing compliance tag" },
      { level: "low", text: "Buyer accessed documents rapidly" },
    ],
    complianceScore: 88, // %
  };

  function riskColor(level) {
    switch (level) {
      case "high":
        return "bg-red-600 text-white";
      case "medium":
        return "bg-orange-600 text-white";
      case "low":
        return "bg-yellow-500 text-white";
      default:
        return "bg-gray-600 text-white";
    }
  }

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Compliance Center</h1>
        <p className="text-gray-600 text-lg">
          Compliance status and risk analysis for this deal room.
        </p>
      </header>

      {/* COMPLIANCE SCORE */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-4 text-center">
        <h2 className="text-2xl font-bold">Compliance Score</h2>
        <p className="text-6xl font-bold text-blue-600">
          {compliance.complianceScore}%
        </p>
        <p className="text-gray-700">
          Overall compliance health based on NDA, verification, documents,
          permissions, and activity.
        </p>
      </section>

      {/* NDA COMPLIANCE */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">NDA Compliance</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="p-6 bg-gray-50 rounded-xl shadow-sm">
            <p className="text-lg">
              <strong>Buyer Signed:</strong>{" "}
              {compliance.nda.buyerSigned ? "Yes" : "No"}
            </p>
          </div>

          <div className="p-6 bg-gray-50 rounded-xl shadow-sm">
            <p className="text-lg">
              <strong>Seller Signed:</strong>{" "}
              {compliance.nda.sellerSigned ? "Yes" : "No"}
            </p>
          </div>
        </div>

        <p className="text-gray-600 text-sm">
          Last updated: {compliance.nda.lastUpdated}
        </p>
      </section>

      {/* VERIFICATION */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Identity Verification</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="p-6 bg-gray-50 rounded-xl shadow-sm">
            <p className="text-lg">
              <strong>Buyer Verified:</strong>{" "}
              {compliance.verification.buyerVerified ? "Yes" : "No"}
            </p>
          </div>

          <div className="p-6 bg-gray-50 rounded-xl shadow-sm">
            <p className="text-lg">
              <strong>Seller Verified:</strong>{" "}
              {compliance.verification.sellerVerified ? "Yes" : "No"}
            </p>
          </div>
        </div>

        <p className="text-gray-600 text-sm">
          Last updated: {compliance.verification.lastUpdated}
        </p>
      </section>

      {/* DOCUMENT COMPLIANCE */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Document Compliance</h2>

        <div className="space-y-4">
          {compliance.documents.map((doc, idx) => (
            <div
              key={idx}
              className="p-6 border rounded-xl bg-white shadow-sm flex justify-between"
            >
              <span className="text-gray-800 font-medium">{doc.name}</span>
              <span
                className={`px-3 py-1 rounded-full ${
                  doc.compliant
                    ? "bg-green-600 text-white"
                    : "bg-red-600 text-white"
                }`}
              >
                {doc.compliant ? "Compliant" : "Non‑Compliant"}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* PERMISSION COMPLIANCE */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Permission Compliance</h2>

        <div className="space-y-4">
          {Object.entries(compliance.permissions).map(([key, value]) => (
            <div
              key={key}
              className="p-4 bg-gray-50 border rounded-xl shadow-sm flex justify-between"
            >
              <span className="text-lg capitalize">
                {key.replace(/([A-Z])/g, " $1")}
              </span>
              <span className="font-semibold">
                {value ? "Allowed" : "Restricted"}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ACTIVITY COMPLIANCE */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-6">
        <h2 className="text-2xl font-bold">Activity Compliance</h2>

        <p className="text-lg">
          <strong>Suspicious Events:</strong> {compliance.activity.suspiciousEvents}
        </p>

        <p className="text-gray-700">
          <strong>Last Event:</strong> {compliance.activity.lastEvent}
        </p>

        <p className="text-gray-600 text-sm">
          {compliance.activity.lastEventTime}
        </p>
      </section>

      {/* RISK FLAGS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Risk Flags</h2>

        <div className="space-y-4">
          {compliance.riskFlags.map((flag, idx) => (
            <div
              key={idx}
              className="p-6 border rounded-xl bg-white shadow-sm flex justify-between"
            >
              <span className="text-gray-800">{flag.text}</span>
              <span
                className={`px-3 py-1 rounded-full ${riskColor(flag.level)}`}
              >
                {flag.level.toUpperCase()}
              </span>
            </div>
          ))}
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
