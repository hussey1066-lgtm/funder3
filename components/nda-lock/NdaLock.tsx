"use client";

import { useEffect, useState, ReactNode } from "react";

// ✅ Explicitly type children
export default function NdaLock({ children }: { children: ReactNode }) {
  const [signed, setSigned] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Example: check localStorage or API for NDA status
    const ndaSigned = localStorage.getItem("ndaSigned") === "true";
    setSigned(ndaSigned);
  }, []);

  const handleSign = () => {
    setSigned(true);
    localStorage.setItem("ndaSigned", "true");
    setShowModal(false);
  };

  return (
    <>
      {!signed ? (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
          <div className="p-10 bg-white border rounded-xl shadow space-y-6 text-center">
            <h2 className="text-2xl font-bold">NDA Required</h2>
            <p className="text-gray-600">
              You must sign the NDA before accessing this content.
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition"
            >
              Sign NDA
            </button>
          </div>

          {showModal && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
              <div className="bg-white p-8 rounded-xl shadow space-y-6 max-w-lg">
                <h3 className="text-xl font-bold">Non-Disclosure Agreement</h3>
                <p className="text-gray-700">
                  By clicking “Agree”, you confirm that you will not share or
                  disclose confidential information.
                </p>
                <div className="flex justify-end space-x-4">
                  <button
                    onClick={() => setShowModal(false)}
                    className="px-5 py-2 bg-gray-200 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSign}
                    className="px-5 py-2 bg-blue-600 text-white rounded-xl"
                  >
                    Agree
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <>{children}</>
      )}
    </>
  );
}
