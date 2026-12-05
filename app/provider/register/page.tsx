"use client";

import { useState } from "react";

export default function ProviderRegistrationPage() {
  const [form, setForm] = useState({
    category: "",
    businessName: "",
    tradingName: "",
    companyNumber: "",
    website: "",
    contactName: "",
    email: "",
    phone: "",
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

  const submitForm = () => {
    if (
      !form.terms ||
      !form.privacy ||
      !form.authority
    ) {
      alert(
        "Please accept all consent options."
      );
      return;
    }

    console.log(form);

    alert(
      "Provider registration submitted."
    );
  };

  return (
    <main style={mainStyle}>
      <div style={containerStyle}>
        <h1>Join Funder</h1>

        <div style={cardStyle}>
          <h2>Category</h2>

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

        <div style={cardStyle}>
          <h2>Business Details</h2>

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

        <div style={cardStyle}>
          <h2>Contact Details</h2>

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

        <div style={cardStyle}>
          <h2>Consent</h2>

          <label style={labelStyle}>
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
            I agree to the Terms &
            Conditions
          </label>

          <label style={labelStyle}>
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
            I agree to the Privacy
            Policy
          </label>

          <label style={labelStyle}>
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
            I confirm I am authorised
            to represent this business
          </label>
        </div>

        <button
          style={buttonStyle}
          onClick={submitForm}
        >
          Register Business
        </button>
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
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "8px",
  border: "1px solid #475569",
  background: "#1e293b",
  color: "#fff",
};

const labelStyle = {
  display: "block",
  marginBottom: "12px",
};

const buttonStyle = {
  width: "100%",
  padding: "14px",
  borderRadius: "10px",
  border: "none",
  background: "#16a34a",
  color: "#fff",
  fontWeight: 700,
  cursor: "pointer",
};
