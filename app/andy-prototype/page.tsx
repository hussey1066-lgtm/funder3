"use client";

import { useState } from "react";

export default function AndyPrototype() {
  const [screen, setScreen] = useState("home");

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-6xl mx-auto">

        {screen === "home" && (
          <>
            <h1 className="text-6xl font-bold mb-4">
              Andy AI
            </h1>

            <p className="text-2xl text-zinc-400 mb-10">
              I noticed you've selected Property.
              How can I help you today?
            </p>

            <h2 className="text-amber-400 text-xl mb-6">
              Select an Option to start
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mb-12">

              <button
                onClick={() => setScreen("buy")}
                className="bg-blue-700 p-8 rounded-3xl text-left"
              >
                <div className="text-2xl font-bold">
                  Buy a Property
                </div>

                <div className="mt-2">
                  Find residential and commercial opportunities.
                </div>
              </button>

              <button
                onClick={() => setScreen("sell")}
                className="bg-green-700 p-8 rounded-3xl text-left"
              >
                <div className="text-2xl font-bold">
                  Sell a Property
                </div>

                <div className="mt-2">
                  Market your property to qualified buyers.
                </div>
              </button>

              <button
                onClick={() => setScreen("rent")}
                className="bg-purple-700 p-8 rounded-3xl text-left"
              >
                <div className="text-2xl font-bold">
                  Rent a Property
                </div>
              </button>

              <button
                onClick={() => setScreen("list")}
                className="bg-orange-700 p-8 rounded-3xl text-left"
              >
                <div className="text-2xl font-bold">
                  List a Rental Property
                </div>
              </button>

            </div>

            <h2 className="text-amber-400 text-xl mb-6">
              Existing Clients
            </h2>

            <div className="grid md:grid-cols-3 gap-4">

              <div className="bg-zinc-900 p-6 rounded-3xl">
                <h3 className="text-xl font-bold">
                  View My Transactions
                </h3>
              </div>

              <div className="bg-zinc-900 p-6 rounded-3xl">
                <h3 className="text-xl font-bold">
                  Open My Deal Room
                </h3>
              </div>

              <div className="bg-zinc-900 p-6 rounded-3xl">
                <h3 className="text-xl font-bold">
                  Property Dashboard
                </h3>
              </div>

            </div>
          </>
        )}

        {screen === "sell" && (
          <>
            <button
              onClick={() => setScreen("home")}
              className="mb-8 text-amber-400"
            >
              ← Back
            </button>

            <h1 className="text-5xl font-bold mb-6">
              Property Seller Journey
            </h1>

            <p className="text-xl text-zinc-400 mb-8">
              What type of property are you selling?
            </p>

            <div className="grid gap-4">

              <button className="bg-zinc-900 p-6 rounded-3xl text-left">
                🏡 Residential
              </button>

              <button className="bg-zinc-900 p-6 rounded-3xl text-left">
                🏢 Commercial
              </button>

              <button className="bg-zinc-900 p-6 rounded-3xl text-left">
                🌍 Land
              </button>

              <button className="bg-zinc-900 p-6 rounded-3xl text-left">
                🏙 Mixed Use
              </button>

              <button className="bg-zinc-900 p-6 rounded-3xl text-left">
                📁 Portfolio
              </button>

            </div>
          </>
        )}

        {screen === "buy" && (
          <h1 className="text-5xl font-bold">
            Property Buyer Journey
          </h1>
        )}

        {screen === "rent" && (
          <h1 className="text-5xl font-bold">
            Property Rental Journey
          </h1>
        )}

        {screen === "list" && (
          <h1 className="text-5xl font-bold">
            Rental Listing Journey
          </h1>
        )}

      </div>
    </div>
  );
}
