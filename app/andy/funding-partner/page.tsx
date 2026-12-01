"use client";

import { useEffect, useState } from "react";

type WizardData = {
  partnerType: string;
  organisationName: string;
  tradingName: string;
  headline: string;
  description: string;
  products: string[];
  minFunding: string;
  maxFunding: string;
  coverage: string;
  borrowerTypes: string;
  website: string;
  email: string;
  phone: string;
advertHeading: string;
advertDescription: string;

  createAdvert: boolean | null;
};

const DRAFT_KEY = "funding-partner-draft";

export default function FundingPartnerPage() {
  const [step, setStep] = useState(1);
  const [hasUnsavedChanges, setHasUnsavedChanges] =
    useState(false);

  const [draftFound, setDraftFound] =
    useState(false);

  const [form, setForm] =
    useState<WizardData>({
      partnerType: "",
      organisationName: "",
      tradingName: "",
      headline: "",
      description: "",
      products: [],
      minFunding: "",
      maxFunding: "",
      coverage: "",
      borrowerTypes: "",
      website: "",
      email: "",
      phone: "",
      createAdvert: null,
    });

  useEffect(() => {
    const draft =
      localStorage.getItem(DRAFT_KEY);

    if (draft) {
      setDraftFound(true);
    }
  }, []);

  useEffect(() => {
    const beforeUnload = (
      e: BeforeUnloadEvent
    ) => {
      if (!hasUnsavedChanges) return;

      e.preventDefault();
      e.returnValue = "";
    };

    window.addEventListener(
      "beforeunload",
      beforeUnload
    );

    return () =>
      window.removeEventListener(
        "beforeunload",
        beforeUnload
      );
  }, [hasUnsavedChanges]);

  const updateField = (
    field: keyof WizardData,
    value: any
  ) => {
    setHasUnsavedChanges(true);

    setForm((prev) => ({
      ...prev,
      value,
    }));
  };

  const saveDraft = () => {
    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({
        step,
        form,
        savedAt:
          new Date().toISOString(),
      })
    );

    setHasUnsavedChanges(false);

    alert("Draft Saved");
  };

  const resumeDraft = () => {
    const draft =
      localStorage.getItem(DRAFT_KEY);

    if (!draft) return;

    const parsed =
      JSON.parse(draft);

    setStep(parsed.step || 1);
    setForm(parsed.form);

    setDraftFound(false);
  };

  const deleteDraft = () => {
    if (
      !window.confirm(
        "Delete saved draft?"
      )
    )
      return;

    localStorage.removeItem(
      DRAFT_KEY
    );

    setDraftFound(false);

    alert("Draft Deleted");
  };

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };

  const previousStep = () => {
    setStep((prev) => prev - 1);
  };

  const toggleProduct = (
    product: string
  ) => {
    const exists =
      form.products.includes(product);

    updateField(
      "products",
      exists
        ? form.products.filter(
            (p) => p !== product
          )
        : [...form.products, product]
    );
  };

  if (draftFound) {
    return (
      <main style={mainStyle}>
        <div style={cardStyle}>
          <h1>
            Funding Partner Draft
            Found
          </h1>

          <p>
            A saved application was
            found.
          </p>

          <button
            onClick={resumeDraft}
            style={buttonStyle}
          >
            Resume Draft
          </button>

          <button
            onClick={() =>
              setDraftFound(false)
            }
            style={buttonStyle}
          >
            Start Again
          </button>

          <button
            onClick={deleteDraft}
            style={{
              ...buttonStyle,
              background: "#dc2626",
            }}
          >
            Delete Draft
          </button>
        </div>
      </main>
    );
  }

  return (
    <main style={mainStyle}>
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <h1>
          Become A Funding Partner
        </h1>

<p>
  Step {step} of 11
</p>
        {step === 1 && (
          <div style={cardStyle}>
            <h2>
              Partner Type
            </h2>

            {[
              "Private Investor",
              "Private Lender",
              "Family Office",
              "Institutional Funder",
              "Broker",
              "Introducer",
            ].map((item) => (
              <button
                key={item}
                style={buttonStyle}
                onClick={() =>
                  updateField(
                    "partnerType",
                    item
                  )
                }
              >
                {item}
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div style={cardStyle}>
            <h2>
              Organisation Details
            </h2>

            <input
              style={inputStyle}
              placeholder="Organisation Name"
              value={
                form.organisationName
              }
              onChange={(e) =>
                updateField(
                  "organisationName",
                  e.target.value
                )
              }
            />

            <input
              style={inputStyle}
              placeholder="Trading Name"
              value={
                form.tradingName
              }
              onChange={(e) =>
                updateField(
                  "tradingName",
                  e.target.value
                )
              }
            />

            <input
              style={inputStyle}
              placeholder="Headline"
              value={form.headline}
              onChange={(e) =>
                updateField(
                  "headline",
                  e.target.value
                )
              }
            />

            <textarea
              style={{
                ...inputStyle,
                minHeight: "120px",
              }}
              placeholder="Description"
              value={
                form.description
              }
              onChange={(e) =>
                updateField(
                  "description",
                  e.target.value
                )
              }
            />
          </div>
        )}

        {step === 3 && (
          <div style={cardStyle}>
            <h2>
              Products
            </h2>

            {[
              "Personal Loans",
              "Business Loans",
              "Residential Mortgages",
              "Commercial Mortgages",
              "Bridging Finance",
              "Development Finance",
              "Asset Finance",
              "Invoice Finance",
              "Equity Investment",
              "Mezzanine Finance",
              "Venture Capital",
              "Angel Investment",
              "Joint Venture Funding",
              "Private Equity",
              "M&A Funding",
            ].map((product) => (
              <label
                key={product}
                style={{
                  display:
                    "block",
                  marginBottom:
                    "10px",
                }}
              >
                <input
                  type="checkbox"
                  checked={form.products.includes(
                    product
                  )}
                  onChange={() =>
                    toggleProduct(
                      product
                    )
                  }
                />{" "}
                {product}
              </label>
            ))}
          </div>
        )}

        {step > 3 && (
          <div style={cardStyle}>
            <h2>
              Remaining Steps
            </h2>

            <p>
              Funding Criteria
            </p>

            <p>
              Coverage
            </p>

            <p>
              Borrowers
            </p>

            <p>
              Contact Details
            </p>

{step === 8 && (
  <div style={cardStyle}>
    <h2>
      Free Marketplace Advertisement
    </h2>

    <p>
      Would you like to create a free
      advertisement card on Funder?
    </p>

    <button
      style={{
        ...buttonStyle,
        width: "100%",
        marginBottom: "12px",
        background:
          form.createAdvert === true
            ? "#16a34a"
            : "#374151",
        color: "#fff",
      }}
      onClick={() =>
        updateField(
          "createAdvert",
          true
        )
      }
    >
      ✅ Yes - Create Advertisement
    </button>

    <button
      style={{
        ...buttonStyle,
        width: "100%",
        background:
          form.createAdvert === false
            ? "#dc2626"
            : "#374151",
        color: "#fff",
      }}
      onClick={() =>
        updateField(
          "createAdvert",
          false
        )
      }
    >
      ❌ No - Skip Advertisement
    </button>
  </div>
)}

{step === 9 && form.createAdvert && (
  <div style={cardStyle}>
    <h2>
      Advertisement Builder
    </h2>

    <input
      style={inputStyle}
      placeholder="Advertisement Heading"
      value={form.advertHeading}
      onChange={(e) =>
        updateField(
          "advertHeading",
          e.target.value
        )
      }
    />

    <textarea
      style={{
        ...inputStyle,
        minHeight: "120px",
      }}
      placeholder="Advertisement Description"
      value={form.advertDescription}
      onChange={(e) =>
        updateField(
          "advertDescription",
          e.target.value
        )
      }
    />

    <h3>Upload Logo</h3>

    <input
      type="file"
      accept="image/*"
    />

    <br />
    <br />

    <h3>Upload Banner</h3>

    <input
      type="file"
      accept="image/*"
    />

    <div
      style={{
        marginTop: "20px",
        padding: "20px",
        borderRadius: "12px",
        background: "#0f172a",
      }}
    >
      <h3>
        Marketplace Preview
      </h3>

      <p>
        {form.organisationName}
      </p>

      <p>
        {form.advertHeading}
      </p>

      <p>
        {form.advertDescription}
      </p>

      <p>
        {form.coverage}
      </p>
    </div>
  </div>
)}

{step === 10 && (
  <div style={cardStyle}>
    <h2>
      Review Profile
    </h2>

    <p>
      <strong>Partner Type:</strong>{" "}
      {form.partnerType}
    </p>

    <p>
      <strong>Organisation:</strong>{" "}
      {form.organisationName}
    </p>

    <p>
      <strong>Products:</strong>{" "}
      {form.products.join(", ")}
    </p>

    <p>
      <strong>Funding:</strong>{" "}
      £{form.minFunding} -
      £{form.maxFunding}
    </p>

    <p>
      <strong>Coverage:</strong>{" "}
      {form.coverage}
    </p>

    <p>
      <strong>Borrowers:</strong>{" "}
      {form.borrowerTypes}
    </p>

    <p>
      <strong>Email:</strong>{" "}
      {form.email}
    </p>

    <p>
      <strong>Phone:</strong>{" "}
      {form.phone}
    </p>

    <button
      style={buttonStyle}
      onClick={() => setStep(1)}
    >
      Edit Partner Type
    </button>

    <button
      style={buttonStyle}
      onClick={() => setStep(2)}
    >
      Edit Organisation
    </button>

    <button
      style={buttonStyle}
      onClick={() => setStep(3)}
    >
      Edit Products
    </button>
  </div>
)}

{step === 11 && (
  <div style={cardStyle}>
    <h2>
      Publish Profile
    </h2>

    <button
      style={{
        ...buttonStyle,
        background: "#16a34a",
        color: "#fff",
      }}
      onClick={() => {
        localStorage.setItem(
          "funding-partner-profile",
          JSON.stringify(form)
        );

        localStorage.removeItem(
          "funding-partner-draft"
        );

        alert(
          "Funding Partner Profile Published"
        );
      }}
    >
      Publish Profile
    </button>
  </div>
)}
            <p>Publish</p>
          </div>
        )}

        <div
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "20px",
          }}
        >
          {step > 1 && (
            <button
              style={buttonStyle}
              onClick={
                previousStep
              }
            >
              Back
            </button>
          )}

          <button
            style={buttonStyle}
            onClick={saveDraft}
          >
            Save Draft
          </button>

        {step < 11 && (
            <button
              style={buttonStyle}
              onClick={nextStep}
            >
              Continue
            </button>
          )}
        </div>
      </div>
    </main>
  );
}

const mainStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(180deg,#020617,#07153d,#020617)",
  color: "#fff",
  padding: "24px",
} as const;

const cardStyle = {
  background: "#111827",
  padding: "24px",
  borderRadius: "16px",
  marginBottom: "20px",
} as const;

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "8px",
  border: "1px solid #374151",
} as const;

const buttonStyle = {
  padding: "14px",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
} as const;
