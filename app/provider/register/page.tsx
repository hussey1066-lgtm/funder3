"use client";

import { useState } from "react";

export default function ProviderRegistrationPage() {
  const [step, setStep] = useState(1);
const [form, setForm] = useState({
  category: "",

  businessName: "",
  tradingName: "",
  companyNumber: "",
  website: "",

  contactName: "",
  email: "",
  phone: "",

  plan: "",
  feedType: "",

  products: [] as string[],
  borrowerTypes: [] as string[],

minimumLoan: "",
maximumLoan: "",
maxLTV: "",
coverage: "",

headline: "",
summary: "",
websiteUrl: "",
linkedinUrl: "",

  terms: false,
  privacy: false,
  authority: false,
});

const updateField = (
  field: string,
  value: string | boolean
) => {
  setForm((prev) => ({
    ...prev,
    [field]: value,
  }));
};

const toggleArrayValue = (
  field: "products" | "borrowerTypes",
  value: string
) => {
  setForm((prev) => {
    const current =
      prev[field] as string[];

    return {
      ...prev,
      [field]: current.includes(value)
        ? current.filter(
            (item) => item !== value
          )
        : [...current, value],
    };
  });
};


  const next = () =>
    setStep((prev) => prev + 1);

  const back = () =>
    setStep((prev) => prev - 1);

  const submit = () => {
    console.log(form);

    alert(
      "Provider registration submitted."
    );
  };

  return (
    <main style={mainStyle}>
      <div style={containerStyle}>

<h1
  style={{
    marginBottom: "10px",
  }}
>
  Join Funder
</h1>

<p
  style={{
    color: "#94a3b8",
    marginBottom: "12px",
  }}
>
  Step {step} of 8
</p>

<div
  style={{
    width: "100%",
    height: "10px",
    background: "#1e293b",
    borderRadius: "999px",
    marginBottom: "24px",
    overflow: "hidden",
  }}
>
  <div
    style={{
      width: `${(step / 8) * 100}%`,
      height: "100%",
      background: "#16a34a",
      transition: "0.3s",
    }}
  />
</div>

        {step === 1 && (
          <div style={cardStyle}>
            <h2>
              Choose Category
            </h2>

            <select
              style={inputStyle}
              value={form.category}
              onChange={(e) =>
                updateField(
                  "category",
                  e.target.value
                )
              }
            >
              <option value="">
                Select Category
              </option>

              <option>
                Funding Partner
              </option>

              <option>
                Solicitor
              </option>

              <option>
                Surveyor
              </option>

              <option>
                Accountant
              </option>

              <option>
                Insurance Broker
              </option>

              <option>
                Property Professional
              </option>

              <option>
                Estate Agent
              </option>
            </select>
          </div>
        )}

        {step === 2 && (
          <div style={cardStyle}>
            <h2>
              Business Details
            </h2>

            <input
              style={inputStyle}
              placeholder="Business Name"
              value={form.businessName}
              onChange={(e) =>
                updateField(
                  "businessName",
                  e.target.value
                )
              }
            />

            <input
              style={inputStyle}
              placeholder="Trading Name"
              value={form.tradingName}
              onChange={(e) =>
                updateField(
                  "tradingName",
                  e.target.value
                )
              }
            />

            <input
              style={inputStyle}
              placeholder="Company Number"
              value={form.companyNumber}
              onChange={(e) =>
                updateField(
                  "companyNumber",
                  e.target.value
                )
              }
            />

            <input
              style={inputStyle}
              placeholder="Website"
              value={form.website}
              onChange={(e) =>
                updateField(
                  "website",
                  e.target.value
                )
              }
            />
          </div>
        )}

        {step === 3 && (
          <div style={cardStyle}>
            <h2>
              Contact Details
            </h2>

            <input
              style={inputStyle}
              placeholder="Contact Name"
              value={form.contactName}
              onChange={(e) =>
                updateField(
                  "contactName",
                  e.target.value
                )
              }
            />

            <input
              style={inputStyle}
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                updateField(
                  "email",
                  e.target.value
                )
              }
            />

            <input
              style={inputStyle}
              placeholder="Phone"
              value={form.phone}
              onChange={(e) =>
                updateField(
                  "phone",
                  e.target.value
                )
              }
            />
          </div>
        )}

        {step === 4 &&
          form.category !==
            "Estate Agent" && (
            <div style={cardStyle}>
              <h2>
                Choose Plan
              </h2>

              <label
                style={labelStyle}
              >
                <input
                  type="radio"
                  name="plan"
                  onChange={() =>
                    updateField(
                      "plan",
                      "free"
                    )
                  }
                />
                Free
              </label>

              <label
                style={labelStyle}
              >
                <input
                  type="radio"
                  name="plan"
                  onChange={() =>
                    updateField(
                      "plan",
                      "professional"
                    )
                  }
                />
                Professional £9.99
              </label>

              <label
                style={labelStyle}
              >
                <input
                  type="radio"
                  name="plan"
                  onChange={() =>
                    updateField(
                      "plan",
                      "premium"
                    )
                  }
                />
                Premium £29.99
              </label>
            </div>
          )}

{step === 4 &&
  form.category ===
    "Funding Partner" && (
    <div style={cardStyle}>
      <h2>
        Funding Criteria
      </h2>

      <h3>
        Funding Products
      </h3>

      {[
        "Bridging",
        "Development",
        "Commercial",
        "Buy To Let",
        "Refurbishment",
        "Auction"
      ].map((product) => (
        <label
          key={product}
          style={labelStyle}
        >
          <input
            type="checkbox"
            checked={form.products.includes(
              product
            )}
            onChange={() =>
              toggleArrayValue(
                "products",
                product
              )
            }
          />
          {" "}
          {product}
        </label>
      ))}

      <h3>
        Loan Range
      </h3>

      <input
        style={inputStyle}
        placeholder="Minimum Loan"
        value={form.minimumLoan}
        onChange={(e) =>
          updateField(
            "minimumLoan",
            e.target.value
          )
        }
      />

      <input
        style={inputStyle}
        placeholder="Maximum Loan"
        value={form.maximumLoan}
        onChange={(e) =>
          updateField(
            "maximumLoan",
            e.target.value
          )
        }
      />

      <input
        style={inputStyle}
        placeholder="Maximum LTV %"
        value={form.maxLTV}
        onChange={(e) =>
          updateField(
            "maxLTV",
            e.target.value
          )
        }
      />

      <h3>
        Coverage
      </h3>

      <select
        style={inputStyle}
        value={form.coverage}
        onChange={(e) =>
          updateField(
            "coverage",
            e.target.value
          )
        }
      >
        <option value="">
          Select Coverage
        </option>

        <option>
          United Kingdom
        </option>

        <option>
          England
        </option>

        <option>
          Scotland
        </option>

        <option>
          Wales
        </option>

        <option>
          Northern Ireland
        </option>
      </select>

      <h3>
        Borrower Types
      </h3>

      {[
        "Individuals",
        "SPVs",
        "Limited Companies",
        "Developers",
        "Landlords"
      ].map((borrower) => (
        <label
          key={borrower}
          style={labelStyle}
        >
          <input
            type="checkbox"
            checked={form.borrowerTypes.includes(
              borrower
            )}
            onChange={() =>
              toggleArrayValue(
                "borrowerTypes",
                borrower
              )
            }
          />
          {" "}
          {borrower}
        </label>
      ))}
    </div>
)}


{step === 6 &&
  form.category !==
    "Estate Agent" && (
  <div style={cardStyle}>
    <h2>
      Choose Plan
    </h2>

    <label style={labelStyle}>
      <input
        type="radio"
        name="plan"
        onChange={() =>
          updateField(
            "plan",
            "free"
          )
        }
      />
      Free
    </label>

    <label style={labelStyle}>
      <input
        type="radio"
        name="plan"
        onChange={() =>
          updateField(
            "plan",
            "professional"
          )
        }
      />
      Professional £9.99
    </label>

    <label style={labelStyle}>
      <input
        type="radio"
        name="plan"
        onChange={() =>
          updateField(
            "plan",
            "premium"
          )
        }
      />
      Premium £49.99
    </label>
  </div>
)}

{step === 5 &&
  form.category ===
    "Funding Partner" && (
  <div style={cardStyle}>
    <h2>
      Profile & Branding
    </h2>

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
      placeholder="Company Summary"
      value={form.summary}
      onChange={(e) =>
        updateField(
          "summary",
          e.target.value
        )
      }
    />

    <input
      style={inputStyle}
      placeholder="Website URL"
      value={form.websiteUrl}
      onChange={(e) =>
        updateField(
          "websiteUrl",
          e.target.value
        )
      }
    />

    <input
      style={inputStyle}
      placeholder="LinkedIn URL"
      value={form.linkedinUrl}
      onChange={(e) =>
        updateField(
          "linkedinUrl",
          e.target.value
        )
      }
    />
  </div>
)}

        {step === 7 && (
          <div style={cardStyle}>
            <h2>
              Consent
            </h2>

            <label
              style={labelStyle}
            >
              <input
                type="checkbox"
                checked={form.terms}
                onChange={(e) =>
                  updateField(
                    "terms",
                    e.target.checked
                  )
                }
              />
              Accept Terms
            </label>

            <label
              style={labelStyle}
            >
              <input
                type="checkbox"
                checked={form.privacy}
                onChange={(e) =>
                  updateField(
                    "privacy",
                    e.target.checked
                  )
                }
              />
              Accept Privacy Policy
            </label>

            <label
              style={labelStyle}
            >
              <input
                type="checkbox"
                checked={form.authority}
                onChange={(e) =>
                  updateField(
                    "authority",
                    e.target.checked
                  )
                }
              />
              Authorised
              Representative
            </label>
          </div>
        )}

        {step === 8 && (
          <div style={cardStyle}>
            <h2>
              Review
            </h2>

            <pre
              style={{
                whiteSpace:
                  "pre-wrap",
              }}
            >
              {JSON.stringify(
                form,
                null,
                2
              )}
            </pre>
          </div>
        )}

        <div
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "20px",
            flexWrap: "wrap"
          }}
        >
          {step > 1 && (
            <button
              style={buttonStyle}
              onClick={back}
            >
              Back
            </button>
          )}

          {step < 8 && (
            <button
              style={buttonStyle}
              onClick={next}
            >
              Continue
            </button>
          )}

          {step === 8 && (
            <button
              style={buttonStyle}
              onClick={submit}
            >
              Submit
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
  padding: "40px 20px",
};

const containerStyle = {
  maxWidth: "900px",
  margin: "0 auto",
  width: "100%",
};
const cardStyle = {
  background: "#111827",
  border: "1px solid #334155",
  borderRadius: "16px",
  padding: "24px",
  marginBottom: "20px",
};

const inputStyle = {
  width: "100%",
  minHeight: "48px",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "10px",
  border: "1px solid #475569",
  background: "#1e293b",
  color: "#fff",
  fontSize: "16px",
};

const labelStyle = {
  display: "block",
  marginBottom: "12px",
};

const buttonStyle = {
  flex: 1,
  minHeight: "50px",
  padding: "12px 18px",
  borderRadius: "10px",
  border: "none",
  background: "#16a34a",
  color: "#fff",
  fontWeight: 700,
  cursor: "pointer",
};
