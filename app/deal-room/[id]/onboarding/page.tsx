"use client";
"use client";



import { useState } from "react";
import Link from "next/link";

export default function DealRoomOnboarding({ params }: any) {
  const { id } = params;

  const [step, setStep] = useState(1);

  const totalSteps = 5;

  const next = () => setStep((s) => Math.min(totalSteps, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      {/* HEADER */}
      <header className="space-y-2 text-center">
        <h1 className="text-4xl font-bold">Deal Room Onboarding</h1>
        <p className="text-gray-600 text-lg">
          Complete these steps to enter the deal room.
        </p>
      </header>

      {/* PROGRESS BAR */}
      <section className="space-y-4">
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-blue-600 h-4 transition-all"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          ></div>
        </div>
        <p className="text-gray-700 text-center font-medium">
          Step {step} of {totalSteps}
        </p>
      </section>

      {/* STEP CONTENT */}
      <section className="border rounded-xl p-10 bg-white shadow-sm space-y-8">
        {step === 1 && (
          <>
            <h2 className="text-3xl font-bold">Welcome to the Deal Room</h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              This deal room contains documents, messages, tasks, and activity
              related to the business acquisition process. You will be guided
              through a few quick steps before entering.
            </p>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-3xl font-bold">Sign NDA</h2>
            <p className="text-gray-700 leading-relaxed">
              To protect confidential information, you must sign the NDA before
              accessing documents or messaging the seller.
            </p>

            <div className="p-6 border rounded-xl bg-gray-50 space-y-4">
              <p className="text-gray-700">
                By continuing, you agree not to disclose any confidential
                information shared in this deal room.
              </p>
              <button
                onClick={next}
                className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold"
              >
                I Agree & Sign NDA
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="text-3xl font-bold">Identity Verification</h2>
            <p className="text-gray-700 leading-relaxed">
              Verification helps ensure secure communication between buyer and
              seller. This is a quick, one‑time step.
            </p>

            <div className="p-6 border rounded-xl bg-gray-50 space-y-4">
              <p className="text-gray-700">
                Demo mode: Verification is automatically approved.
              </p>
              <button
                onClick={next}
                className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold"
              >
                Complete Verification
              </button>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <h2 className="text-3xl font-bold">Document Overview</h2>
            <p className="text-gray-700 leading-relaxed">
              The deal room contains financials, lease agreements, business
              overviews, and other documents uploaded by the seller.
            </p>

            <ul className="space-y-3 text-gray-700">
              <li>• Financial Summary</li>
              <li>• Lease Agreement</li>
              <li>• Business Overview</li>
              <li>• Additional due‑diligence files</li>
            </ul>

            <button
              onClick={next}
              className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold"
            >
              Continue
            </button>
          </>
        )}

        {step === 5 && (
          <>
            <h2 className="text-3xl font-bold">Messaging Overview</h2>
            <p className="text-gray-700 leading-relaxed">
              You can message the seller directly inside the deal room. All
              communication is stored securely and chronologically.
            </p>

            <ul className="space-y-3 text-gray-700">
              <li>• Ask questions</li>
              <li>• Schedule calls</li>
              <li>• Request additional documents</li>
            </ul>

            <Link
              href={`/deal-room/${id}/dashboard`}
              className="block mt-6 px-10 py-4 bg-green-600 text-white text-lg font-semibold rounded-xl text-center"
            >
              Enter Deal Room
            </Link>
          </>
        )}
      </section>

      {/* NAVIGATION BUTTONS */}
      <section className="flex justify-between">
        {step > 1 ? (
          <button
            onClick={back}
            className="px-8 py-3 bg-gray-200 rounded-xl font-medium"
          >
            Back
          </button>
        ) : (
          <div></div>
        )}

        {step < totalSteps && (
          <button
            onClick={next}
            className="px-8 py-3 bg-blue-600 text-white rounded-xl font-medium"
          >
            Next
          </button>
        )}
      </section>
    </main>
  );
}
