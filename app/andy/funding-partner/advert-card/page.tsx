"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FundingPartnerAdvertCardPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    organisationName: "",
    tradingName: "",
    organisationType: "",
    headline: "",
    description: "",
    website: "",
    email: "",
    phone: "",
    minFunding: "",
    maxFunding: "",
    coverage: "",
  });

  const [logoFile, setLogoFile] =
    useState<File | null>(null);

  const [bannerFile, setBannerFile] =
    useState<File | null>(null);

  const updateField = (
    field: string,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const saveProfile = () => {
    const existing = JSON.parse(
      localStorage.getItem(
        "funder3-application"
      ) || "{}"
    );

    localStorage.setItem(
      "funder3-application",
      JSON.stringify({
        ...existing,
        fundingPartnerProfile: form,
      })
    );

    router.push(
      "/andy/funding-partner"
    );
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#020617,#07153d,#020617)",
        color: "#fff",
        padding: "20px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            color: "#38bdf8",
            textAlign: "center",
            marginBottom: "25px",
          }}
        >
          Funding Partner Marketplace Profile
        </h1>

        <div
          style={{
            background: "#07153d",
            padding: "24px",
            borderRadius: "16px",
            marginBottom: "20px",
          }}
        >
          <h2>
            Organisation Details
          </h2>

          <input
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
            style={inputStyle}
          />

          <input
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
            style={inputStyle}
          />

          <select
            value={
              form.organisationType
            }
            onChange={(e) =>
              updateField(
                "organisationType",
                e.target.value
              )
            }
            style={inputStyle}
          >
            <option value="">
              Select Organisation
              Type
            </option>
            <option>
              Private Investor
            </option>
            <option>
              Private Lender
            </option>
            <option>
              Family Office
            </option>
            <option>
              Institutional Lender
            </option>
            <option>
              Broker
            </option>
            <option>
              Introducer
            </option>
          </select>
        </div>

        <div
          style={{
            background: "#07153d",
            padding: "24px",
            borderRadius: "16px",
            marginBottom: "20px",
          }}
        >
          <h2>Branding</h2>

          <label>
            Upload Logo
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setLogoFile(
                e.target.files?.[0] ||
                  null
              )
            }
            style={{
              marginTop: "10px",
              marginBottom: "20px",
            }}
          />

          <label>
            Upload Banner
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setBannerFile(
                e.target.files?.[0] ||
                  null
              )
            }
            style={{
              marginTop: "10px",
            }}
          />
        </div>

        <div
          style={{
            background: "#07153d",
            padding: "24px",
            borderRadius: "16px",
            marginBottom: "20px",
          }}
        >
          <h2>
            Marketplace Profile
          </h2>

          <input
            placeholder="Headline"
            value={form.headline}
            onChange={(e) =>
              updateField(
                "headline",
                e.target.value
              )
            }
            style={inputStyle}
          />

          <textarea
            placeholder="Describe your services"
            value={
              form.description
            }
            onChange={(e) =>
              updateField(
                "description",
                e.target.value
              )
            }
            style={{
              ...inputStyle,
              minHeight:
                "140px",
            }}
          />
        </div>

        <div
          style={{
            background: "#07153d",
            padding: "24px",
            borderRadius: "16px",
            marginBottom: "20px",
          }}
        >
          <h2>
            Funding Criteria
          </h2>

          <input
            placeholder="Minimum Funding (£)"
            value={
              form.minFunding
            }
            onChange={(e) =>
              updateField(
                "minFunding",
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            placeholder="Maximum Funding (£)"
            value={
              form.maxFunding
            }
            onChange={(e) =>
              updateField(
                "maxFunding",
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            placeholder="Coverage Area (UK, Spain, Europe etc)"
            value={
              form.coverage
            }
            onChange={(e) =>
              updateField(
                "coverage",
                e.target            )
            }
            style={inputStyle}
          />
        </div>

        <div
          style={{
            background: "#07153d",
            padding: "24px",
            borderRadius: "16px",
            marginBottom: "20px",
          }}
        >
          <h2>
            Contact Details
          </h2>

          <input
            placeholder="Website"
            value={form.website}
            onChange={(e) =>
              updateField(
                "website",
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              updateField(
                "email",
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            placeholder="Telephone"
            value={form.phone}
            onChange={(e) =>
              updateField(
                "phone",
                e.target.value
              )
            }
            style={inputStyle}
          />
        </div>

        <div
          style={{
            background: "#07153d",
            borderRadius: "16px",
            padding: "24px",
            marginBottom: "25px",
          }}
        >
          <h2>
            Marketplace Preview
          </h2>

          <div
            style={{
              background:
                "#0f172a",
              borderRadius:
                "16px",
              overflow:
                "hidden",
            }}
          >
            <div
              style={{
                height: "180px",
                background:
                  "#334155",
                display: "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
              }}
            >
              {bannerFile
                ? "Banner Selected"
                : "Banner Preview"}
            </div>

            <div
              style={{
                padding: "20px",
              }}
            >
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius:
                    "50%",
                  background:
                    "#475569",
                  display: "flex",
                  alignItems:
                    "center",
                  justifyContent:
                    "center",
                  marginBottom:
                    "20px",
                }}
              >
                {logoFile
                  ? "Logo"
                  : "Logo"}
              </div>

              <h2>
                {form.organisationName ||
                  "Organisation Name"}
              </h2>

              <p>
                {form.headline ||
                  "Professional Headline"}
              </p>

              <p>
                {form.coverage ||
                  "Coverage Area"}
              </p>

              <p>
                £
                {form.minFunding ||
                  "0"}
                {" - "}£
                {form.maxFunding ||
                  "0"}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={
            saveProfile
          }
          style={{
            width: "100%",
            padding: "18px",
            background:
              "#d4af37",
            color: "#000",
            border: "none",
            borderRadius:
              "14px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Publish Marketplace Profile
        </button>
      </div>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "12px",
  borderRadius: "10px",
  border:
    "1px solid rgba(255,255,255,0.15)",
  background: "#0f172a",
  color: "#fff",
  boxSizing:
    "border-box" as const,
};
