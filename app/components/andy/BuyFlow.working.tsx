"use client";

import SearchResults from "./SearchResults";
import { useState } from "react";

export default function BuyFlow() {
  const [step, setStep] = useState(1);

  const [answers, setAnswers] = useState({
    propertyType: "",
    country: "",
    region: "",
    budget: "",
    finance: "",
    timeline: "",
  });

  const selectAnswer = (
    field: keyof typeof answers,
    value: string
  ) => {
    setAnswers((prev) => ({
      ...prev,
      [field]: value,
    }));

    setStep(step + 1);
  };

const OptionCard = ({
  label,
  field,
  icon,
  colour,
}: {
  label: string;
  field: keyof typeof answers;
  icon: string;
  colour: string;
}) => (
  <button
    onClick={() =>
      selectAnswer(field, label)
    }
    className={`
      w-full
      p-8
      text-left
      rounded-3xl
      ${colour}
      hover:scale-[1.02]
      transition-all
      duration-300
      shadow-xl
    `}
  >
    <div className="text-5xl mb-4">
      {icon}
    </div>

    <div className="text-3xl font-bold text-white">
      {label}
    </div>
  </button>
);
  return (
    <div className="max-w-5xl mx-auto">

      <div className="mb-10">

        <div className="text-amber-400 uppercase tracking-[0.25em] text-sm font-semibold mb-4">
          Buy Property
        </div>

        <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="bg-amber-500 h-full transition-all"
            style={{
              width: `${(step / 7) * 100}%`,
            }}
          />
        </div>

      </div>

{step === 1 && (
  <div className="space-y-8">

    <div className="mb-8">

      <div className="text-amber-400 uppercase tracking-[0.25em] text-sm font-semibold mb-3">
        Buy Property
      </div>

      <h1 className="text-6xl font-black mb-4">
        Let's Find Your Ideal Property
      </h1>

      <p className="text-zinc-400 text-xl">
        Start by selecting the type of property you're interested in.
      </p>

    </div>

    <div className="grid md:grid-cols-2 gap-6">

      <OptionCard
        label="Residential Property"
        field="propertyType"
        icon="🏡"
        colour="bg-blue-700"
      />

      <OptionCard
        label="Commercial Property"
        field="propertyType"
        icon="🏢"
        colour="bg-green-700"
      />

      <OptionCard
        label="Land"
        field="propertyType"
        icon="🌍"
        colour="bg-amber-700"
      />

      <OptionCard
        label="Investment Property"
        field="propertyType"
        icon="📈"
        colour="bg-purple-700"
      />

    </div>

  </div>
)}
      {step === 2 && (
        <div className="space-y-4">

          <h2 className="text-5xl font-bold">
            Where are you looking?
          </h2>

          <OptionCard
            label="United Kingdom"
            field="country"
          />

          <OptionCard
            label="Australia"
            field="country"
          />

        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">

          <h2 className="text-5xl font-bold">
            Which area interests you?
          </h2>

          {answers.country ===
          "Australia" ? (
            <>
              <OptionCard
                label="Sydney"
                field="region"
              />

              <OptionCard
                label="Melbourne"
                field="region"
              />

              <OptionCard
                label="Brisbane"
                field="region"
              />

              <OptionCard
                label="Perth"
                field="region"
              />
            </>
          ) : (
<>
  <OptionCard
    label="London"
    field="region"
  />

  <OptionCard
    label="Manchester"
    field="region"
  />

  <OptionCard
    label="Birmingham"
    field="region"
  />

  <OptionCard
    label="Liverpool"
    field="region"
  />

  <button
    onClick={() => setStep(31)}
    className="
      w-full
      p-6
      text-left
      rounded-3xl
      bg-zinc-900
      border
      border-zinc-700
      hover:border-amber-500
      hover:bg-zinc-800
      transition-all
    "
  >
    <div className="text-2xl font-semibold">
      Other Town / City / Postcode
    </div>
  </button>
</>
          )}

        </div>
      )}
{step === 31 && (
  <div className="space-y-6">

    <h2 className="text-5xl font-bold">
      Enter a Town, City or Postcode
    </h2>

    <input
      type="text"
      placeholder="e.g. Preston, Blackpool, SW1A, M1 1AA"
      className="
        w-full
        rounded-3xl
        bg-zinc-900
        border
        border-zinc-700
        p-6
        text-xl
      "
      value={answers.region}
      onChange={(e) =>
        setAnswers((prev) => ({
          ...prev,
          region: e.target.value,
        }))
      }
    />

    <button
      onClick={() => {
        if (!answers.region.trim()) return;
        setStep(4);
      }}
      className="
        bg-amber-500
        text-black
        px-8
        py-4
        rounded-2xl
        font-bold
      "
    >
      Continue
    </button>

  </div>
)}
      {step === 4 && (
        <div className="space-y-4">

          <h2 className="text-5xl font-bold">
            What is your budget?
          </h2>

          {answers.country ===
          "Australia" ? (
            <>
              <OptionCard
                label="Under A$250,000"
                field="budget"
              />

              <OptionCard
                label="A$250,000 - A$500,000"
                field="budget"
              />

              <OptionCard
                label="A$500,000 - A$1m"
                field="budget"
              />

              <OptionCard
                label="A$1m+"
                field="budget"
              />
            </>
          ) : (
            <>
              <OptionCard
                label="Under £250,000"
                field="budget"
              />

              <OptionCard
                label="£250,000 - £500,000"
                field="budget"
              />

              <OptionCard
                label="£500,000 - £1m"
                field="budget"
              />

              <OptionCard
                label="£1m+"
                field="budget"
              />
            </>
          )}

        </div>
      )}

      {step === 5 && (
        <div className="space-y-4">

          <h2 className="text-5xl font-bold">
            How will you finance the purchase?
          </h2>

          <OptionCard
            label="Mortgage"
            field="finance"
          />

          <OptionCard
            label="Cash"
            field="finance"
          />

          <OptionCard
            label="Investor Funding"
            field="finance"
          />

          <OptionCard
            label="Not Yet Arranged"
            field="finance"
          />

        </div>
      )}

      {step === 6 && (
        <div className="space-y-4">

          <h2 className="text-5xl font-bold">
            When are you hoping to buy?
          </h2>

          <OptionCard
            label="Immediately"
            field="timeline"
          />

          <OptionCard
            label="Within 3 Months"
            field="timeline"
          />

          <OptionCard
            label="Within 6 Months"
            field="timeline"
          />

          <OptionCard
            label="More Than 6 Months"
            field="timeline"
          />

        </div>
      )}

      {step === 7 && (
        <div className="space-y-8">

          <h2 className="text-5xl font-bold">
            Recommended Next Steps
          </h2>

          <div className="rounded-3xl bg-zinc-900 border border-zinc-700 p-8">

            <div className="space-y-3">

              <p>
                <strong>Property Type:</strong>{" "}
                {answers.propertyType}
              </p>

              <p>
                <strong>Location:</strong>{" "}
                {answers.region},{" "}
                {answers.country}
              </p>

              <p>
                <strong>Budget:</strong>{" "}
                {answers.budget}
              </p>

              <p>
                <strong>Finance:</strong>{" "}
                {answers.finance}
              </p>

              <p>
                <strong>Timeline:</strong>{" "}
                {answers.timeline}
              </p>

            </div>

          </div>

          <div className="rounded-3xl bg-zinc-900 border border-zinc-700 p-8">

            <ul className="space-y-2">

              <li>✓ Buyer Profile</li>
              <li>✓ Property Search</li>
              <li>✓ Property Matching</li>
              <li>✓ Alerts</li>
              <li>✓ Viewings</li>
              <li>✓ Offers</li>
              <li>✓ Deal Room</li>
              <li>✓ Completion</li>

            </ul>

          </div>

<button
  onClick={() => setStep(8)}
  className="
    w-full
    rounded-3xl
    bg-amber-500
    text-black
    font-bold
    py-6
    text-2xl
  "
>
  VIEW MATCHING PROPERTIES
</button>          

        </div>
      )}
{step === 8 && (
  <SearchResults setStep={setStep} />
)}
    </div>
  );
}
