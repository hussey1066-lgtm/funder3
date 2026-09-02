"use client";
"use client";



import { useState } from "react";

export default function DealRoomClosingWorkflow({ params }) {
  const { id } = params;

  const steps = [
    {
      id: 1,
      title: "Final Due Diligence",
      description:
        "Buyer reviews final documents, financials, employee list, and compliance items.",
      items: [
        "Review updated financial summary",
        "Verify employee list compliance tags",
        "Confirm supplier contracts",
      ],
    },
    {
      id: 2,
      title: "Document Signing",
      description:
        "Both parties sign the final purchase agreement and required legal documents.",
      items: [
        "Sign Purchase Agreement",
        "Sign Transition Support Agreement",
        "Sign Non‑Compete Agreement",
      ],
    },
    {
      id: 3,
      title: "Funds Transfer",
      description:
        "Buyer transfers funds to escrow or seller account depending on structure.",
      items: [
        "Verify bank details",
        "Initiate funds transfer",
        "Confirm receipt",
      ],
    },
    {
      id: 4,
      title: "Compliance Verification",
      description:
        "Compliance copilot verifies all documents, permissions, and signatures.",
      items: [
        "Verify NDA status",
        "Check permission logs",
        "Validate identity of all signers",
      ],
    },
    {
      id: 5,
      title: "Deal Completion",
      description:
        "Final confirmation, closing certificate issued, and deal room archived.",
      items: [
        "Issue closing certificate",
        "Archive deal room",
        "Enable post‑closing support",
      ],
    },
  ];

  const [currentStep, setCurrentStep] = useState(1);

  const step = steps.find((s) => s.id === currentStep);

  return (
    <main className="max-w-6xl mx-auto py-20 px-6 space-y-20">
      {/* HEADER */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">Closing Workflow</h1>
        <p className="text-gray-600 text-lg">
          Structured closing process for this deal room.
        </p>
      </header>

      {/* PROGRESS BAR */}
      <section className="space-y-4">
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-green-600 h-4 transition-all"
            style={{
              width: `${(currentStep / steps.length) * 100}%`,
            }}
          ></div>
        </div>
        <p className="text-gray-700 text-center font-medium">
          Step {currentStep} of {steps.length}
        </p>
      </section>

      {/* STEP CONTENT */}
      <section className="p-10 border rounded-xl bg-white shadow space-y-8">
        <h2 className="text-3xl font-bold">{step.title}</h2>
        <p className="text-gray-700 leading-relaxed">{step.description}</p>

        <ul className="space-y-3 text-gray-800">
          {step.items.map((item, idx) => (
            <li key={idx}>• {item}</li>
          ))}
        </ul>
      </section>

      {/* NAVIGATION */}
      <section className="flex justify-between">
        {currentStep > 1 ? (
          <button
            onClick={() => setCurrentStep((s) => s - 1)}
            className="px-8 py-3 bg-gray-200 rounded-xl font-medium"
          >
            Back
          </button>
        ) : (
          <div></div>
        )}

        {currentStep < steps.length ? (
          <button
            onClick={() => setCurrentStep((s) => s + 1)}
            className="px-8 py-3 bg-green-600 text-white rounded-xl font-medium"
          >
            Next
          </button>
        ) : (
          <a
            href={`/deal-room/${id}/dashboard`}
            className="px-8 py-3 bg-blue-600 text-white rounded-xl font-medium"
          >
            Finish Closing
          </a>
        )}
      </section>
    </main>
  );
}
