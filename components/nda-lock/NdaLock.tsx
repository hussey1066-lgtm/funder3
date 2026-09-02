"use client";

import { useEffect, useState } from "react";

export default function NdaLock({ children }) {
  const [signed, setSigned] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const nda = localStorage.getItem("nda_signed");
    if (nda === "true") {
      setSigned(true);
    }
  }, []);

  const acceptNda = () => {
    localStorage.setItem("nda_signed", "true");
    setSigned(true);
    setShowModal(false);
  };

  if (signed) {
    return children;
  }

  return (
    <div className="space-y-10">
      {/* NDA LOCKED VIEW */}
      <div className="border rounded-xl p-10 bg-gray-50 text-center space-y-6">
        <h2 className="text-3xl font-bold">NDA Required</h2>
        <p className="text-gray-700 text-lg">
          You must sign the NDA before accessing these documents.
        </p>

        <button
          onClick={() => setShowModal(true)}
          className="px-10 py-4 bg-blue-600 text-white rounded-xl font-semibold"
        >
          Review & Sign NDA
        </button>
      </div>

      {/* NDA MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-6">
          <div className="bg-white rounded-xl p-10 max-w-2xl w-full space-y-6 shadow-xl">
            <h2 className="text-2xl font-bold">Non‑Disclosure Agreement</h2>

            <p className="text-gray-700 leading-relaxed">
              By accessing these documents, you agree not to disclose, share,
              or distribute any confidential information contained within.
              You acknowledge that all materials are provided solely for
              evaluation purposes and remain the property of the seller.
            </p>

            <p className="text-gray-700 leading-relaxed">
              You agree to maintain confidentiality and comply with all
              applicable privacy and data protection laws.
            </p>

            <div className="flex gap-4 pt-4">
              <button
                onClick={acceptNda}
                className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold"
              >
                I Agree & Sign NDA
              </button>

              <button
                onClick={() => setShowModal(false)}
                className="px-8 py-3 bg-gray-200 rounded-xl font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
