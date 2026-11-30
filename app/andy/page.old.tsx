"use client";

import { useState } from "react";
import { questionMatrix } from "@/app/andy/config/questionMatrix";

export default function AndyPage() {
  const [step, setStep] = useState(1);

  const [purpose, setPurpose] = useState("");
  const [product, setProduct] = useState("");
 const [answers, setAnswers] = useState<
  Record<string, string>
>({});

  const [amount, setAmount] = useState("");
  const [propertyAddress, setPropertyAddress] =
    useState("");
const [firstName, setFirstName] =
  useState("");

const [lastName, setLastName] =
  useState("");

const [dateOfBirth, setDateOfBirth] =
  useState("");

const [email, setEmail] =
  useState("");

const [phone, setPhone] =
  useState("");

const [houseNumber, setHouseNumber] =
  useState("");

const [addressLine1, setAddressLine1] =
  useState("");

const [addressLine2, setAddressLine2] =
  useState("");

const [townCity, setTownCity] =
  useState("");

const [postcode, setPostcode] =
  useState("");

const [companyName, setCompanyName] =
  useState("");

const [companyNumber, setCompanyNumber] =
  useState("");

const [yearsTrading, setYearsTrading] =
  useState("");

const [companyHouseNumber, setCompanyHouseNumber] =
  useState("");

const [companyAddress1, setCompanyAddress1] =
  useState("");

const [companyAddress2, setCompanyAddress2] =
  useState("");

const [companyTownCity, setCompanyTownCity] =
  useState("");

const [companyPostcode, setCompanyPostcode] =
  useState("");

 const BackButton = ({
  targetStep,
}: {
  targetStep: number;
}) => (
  <button
    onClick={() => setStep(targetStep)}
    style={{
      background: "#07153d",
      color: "#fff",
      padding: "16px 24px",
      borderRadius: "12px",
      border:
        "1px solid rgba(255,255,255,0.15)",
      cursor: "pointer",
      fontWeight: 600,
    }}
  >
    ← Back
  </button>
);

  const [applicantType, setApplicantType] =
    useState("");

  const [documents, setDocuments] = useState<
    string[]
  >([]);


const currentConfig =
  purpose && product
    ? (
        questionMatrix as Record<
          string,
          Record<string, any>
        >
      )[purpose]?.[product]
    : null;

  const toggleDocument = (
    documentName: string
  ) => {
    setDocuments((prev) =>
      prev.includes(documentName)
        ? prev.filter(
            (item) => item !== documentName
          )
        : [...prev, documentName]
    );
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#020617,#07153d,#020617)",
        color: "white",
        padding: "60px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "rgba(7,21,61,0.45)",
          backdropFilter: "blur(12px)",
          border:
            "1px solid rgba(255,255,255,0.08)",
          borderRadius: "32px",
          padding: "50px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "15px",
          }}
        >
          <img
            src="/images/rs=w_600,h_600,cg_true.webp"
            alt="Andy"
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              border: "4px solid #d4af37",
            }}
          />
        </div>

        <h1
          style={{
            textAlign: "center",
            color: "#38bdf8",
            fontSize: "52px",
            marginBottom: "15px",
          }}
        >
          Andy AI
        </h1>

        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          Let me help you with your funding
          requirement.
        </h2>

        {step === 1 && (
          <>
            <h3
              style={{
                color: "#d4af37",
                marginBottom: "20px",
              }}
            >
              Is this funding for?
            </h3>

            {[
              {
                id: "personal",
                label:
                  "👤 Personal Purposes",
              },
              {
                id: "commercial",
                label:
                  "🏢 Business / Commercial Purposes",
              },
            ].map((item) => (
              <div
                key={item.id}
                onClick={() =>
                  setPurpose(item.id)
                }
                style={{
                  marginBottom: "15px",
                  padding: "20px",
                  borderRadius: "18px",
                  cursor: "pointer",
                  background:
                    purpose === item.id
                      ? "rgba(37,99,235,0.25)"
                      : "#07153d",
                  border:
                    purpose === item.id
                      ? "2px solid #38bdf8"
                      : "1px solid rgba(255,255,255,0.1)",
                  display: "flex",
                  justifyContent:
                    "space-between",
                }}
              >
                <span>{item.label}</span>

                <span>
                  {purpose === item.id
                    ? "✓"
                    : "○"}
                </span>
              </div>
            ))}

            {purpose && (
              <div
                style={{
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                <button
                  onClick={() => setStep(2)}
                  style={{
                    background: "#d4af37",
                    color: "#000",
                    padding: "16px 36px",
                    borderRadius: "12px",
                    border: "none",
                    fontWeight: 700,
                  }}
                >
                  Continue →
                </button>
              </div>
            )}
          </>
        )}

        {step === 2 && (
          <>
            <h3
              style={{
                color: "#d4af37",
                marginBottom: "20px",
              }}
            >
              Which option best describes
              your requirement?
            </h3>

            {(purpose === "personal"
              ? [
                  "Residential Mortgage",
                  "Remortgage",
                  "Buy To Let",
                  "Personal Loan",
                ]
              : [
                  "Business Loan",
                  "Commercial Mortgage",
                  "Bridging Finance",
                  "Development Finance",
                  "Asset Finance",
                  "Invoice Finance",
                  "Investment Raise",
                ]
            ).map((item) => (
              <div
                key={item}
                onClick={() =>
                  setProduct(item)
                }
                style={{
                  marginBottom: "12px",
                  padding: "20px",
                  borderRadius: "18px",
                  cursor: "pointer",
                  background:
                    product === item
                      ? "rgba(37,99,235,0.25)"
                      : "#07153d",
                  border:
                    product === item
                      ? "2px solid #38bdf8"
                      : "1px solid rgba(255,255,255,0.1)",
                  display: "flex",
                  justifyContent:
                    "space-between",
                }}
              >
                <span>{item}</span>
                <span>
                  {product === item
                    ? "✓"
                    : "○"}
                </span>
              </div>
            ))}

            {product && (
<div
  style={{
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    marginTop: "20px",
  }}
>
  <BackButton targetStep={1} />

  <button
    onClick={() => setStep(3)}
    style={{
      background: "#d4af37",
      color: "#000",
      padding: "16px 36px",
      borderRadius: "12px",
      border: "none",
      fontWeight: 700,
    }}
  >
    Continue →
</button>
</div>
)}

</>
)}

{step === 3 && currentConfig && (
  <>
    <h3
      style={{
        color: "#d4af37",
        marginBottom: "20px",
      }}
    >
      Requirement Details
    </h3>

    {currentConfig.fields.map(
      (field: any) => (
        <input
          key={field.key}
          placeholder={field.label}
          value={answers[field.key] || ""}
          onChange={(e) =>
            setAnswers((prev) => ({
              ...prev,
              [field.key]:
                e.target.value,
            }))
          }
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "15px",
            borderRadius: "12px",
          }}
        />
      )
    )}
<div
  style={{
    display: "flex",
    gap: "10px",
    marginTop: "20px",
  }}
>
  <BackButton targetStep={2} />

  <button
    onClick={() => setStep(4)}
    style={{
      background: "#d4af37",
      color: "#000",
      padding: "16px 36px",
      borderRadius: "12px",
      border: "none",
      fontWeight: 700,
    }}
  >
    Continue →
  </button>
</div>
  </>
)}
{step === 4 && currentConfig && (
  <>
    <h3
      style={{
        color: "#d4af37",
        marginBottom: "20px",
      }}
    >
      Applicant Details
    </h3>

    {currentConfig.applicantOptions.map(
      (item: string) => (
        <div
          key={item}
          onClick={() =>
            setApplicantType(item)
          }
          style={{
            marginBottom: "12px",
            padding: "20px",
            borderRadius: "18px",
            cursor: "pointer",
            background:
              applicantType === item
                ? "rgba(37,99,235,0.25)"
                : "#07153d",
            border:
              applicantType === item
                ? "2px solid #38bdf8"
                : "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {item}
        </div>
      )
    )}

    {applicantType && (
<div
  style={{
    display: "flex",
    gap: "10px",
    marginTop: "20px",
  }}
>
  <BackButton targetStep={3} />

  <button
    onClick={() => setStep(5)}
    style={{
      background: "#d4af37",
      color: "#000",
      padding: "16px 36px",
      borderRadius: "12px",
      border: "none",
      fontWeight: 700,
    }}
  >
    Continue →
  </button>
</div>
    )}
  </>
)}
 {step === 5 && (
  <>
    <h3
      style={{
        color: "#d4af37",
        marginBottom: "20px",
      }}
    >
      About You
    </h3>

    <input
      placeholder="First Name"
      value={firstName}
      onChange={(e) =>
        setFirstName(e.target.value)
      }
      style={{
        width: "100%",
        padding: "14px",
        marginBottom: "15px",
        borderRadius: "12px",
      }}
    />

    <input
      placeholder="Last Name"
      value={lastName}
      onChange={(e) =>
        setLastName(e.target.value)
      }
      style={{
        width: "100%",
        padding: "14px",
        marginBottom: "15px",
        borderRadius: "12px",
      }}
    />

    <input
      type="date"
      value={dateOfBirth}
      onChange={(e) =>
        setDateOfBirth(e.target.value)
      }
      style={{
        width: "100%",
        padding: "14px",
        marginBottom: "15px",
        borderRadius: "12px",
      }}
    />

    <input
      placeholder="Email Address"
      value={email}
      onChange={(e) =>
        setEmail(e.target.value)
      }
      style={{
        width: "100%",
        padding: "14px",
        marginBottom: "15px",
        borderRadius: "12px",
      }}
    />

    <input
      placeholder="Phone Number"
      value={phone}
      onChange={(e) =>
        setPhone(e.target.value)
      }
      style={{
        width: "100%",
        padding: "14px",
        marginBottom: "15px",
        borderRadius: "12px",
      }}
    />

    <input
      placeholder="House / Building Number"
      value={houseNumber}
      onChange={(e) =>
        setHouseNumber(
          e.target.value
        )
      }
      style={{
        width: "100%",
        padding: "14px",
        marginBottom: "15px",
        borderRadius: "12px",
      }}
    />

    <input
      placeholder="Address Line 1"
      value={addressLine1}
      onChange={(e) =>
        setAddressLine1(
          e.target.value
        )
      }
      style={{
        width: "100%",
        padding: "14px",
        marginBottom: "15px",
        borderRadius: "12px",
      }}
    />

    <input
      placeholder="Address Line 2"
      value={addressLine2}
      onChange={(e) =>
        setAddressLine2(
          e.target.value
        )
      }
      style={{
        width: "100%",
        padding: "14px",
        marginBottom: "15px",
        borderRadius: "12px",
      }}
    />

    <input
      placeholder="Town / City"
      value={townCity}
      onChange={(e) =>
        setTownCity(
          e.target.value
        )
      }
      style={{
        width: "100%",
        padding: "14px",
        marginBottom: "15px",
        borderRadius: "12px",
      }}
    />

    <input
      placeholder="Postcode"
      value={postcode}
      onChange={(e) =>
        setPostcode(
          e.target.value
        )
      }
      style={{
        width: "100%",
        padding: "14px",
        marginBottom: "20px",
        borderRadius: "12px",
      }}
    />

    {purpose === "commercial" && (
      <>
        <h4
          style={{
            color: "#38bdf8",
            marginTop: "20px",
            marginBottom: "15px",
          }}
        >
          Company Information
        </h4>

        <input
          placeholder="Company Name"
          value={companyName}
          onChange={(e) =>
            setCompanyName(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "15px",
            borderRadius: "12px",
          }}
        />

        <input
          placeholder="Company Registration Number"
          value={companyNumber}
          onChange={(e) =>
            setCompanyNumber(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "15px",
            borderRadius: "12px",
          }}
        />

        <input
          placeholder="Years Trading"
          value={yearsTrading}
          onChange={(e) =>
            setYearsTrading(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "20px",
            borderRadius: "12px",
          }}
        />
      </>
    )}

    <div
      style={{
        display: "flex",
        gap: "10px",
      }}
    >
      <button
        onClick={() => setStep(6)}
        style={{
          background: "#07153d",
          color: "#fff",
          padding: "16px 24px",
          borderRadius: "12px",
          border:
            "1px solid rgba(255,255,255,0.15)",
        }}
      >
        ← Back
      </button>

      <button
        onClick={() => setStep(4)}
        style={{
          background: "#d4af37",
          color: "#000",
          padding: "16px 24px",
          borderRadius: "12px",
          border: "none",
          fontWeight: 700,
        }}
      >
        Continue →

      </button>
    </div>
  </>
)}
{step === 6 && purpose === "commercial" && (
  <>
    <h3
      style={{
        color: "#d4af37",
        marginBottom: "20px",
      }}
    >
      Company Information
    </h3>

    <input
      placeholder="Company Name"
      value={companyName}
      onChange={(e) =>
        setCompanyName(e.target.value)
      }
      style={inputStyle}
    />

    <input
      placeholder="Company Registration Number"
      value={companyNumber}
      onChange={(e) =>
        setCompanyNumber(
          e.target.value
        )
      }
      style={inputStyle}
    />

    <input
      placeholder="Years Trading"
      value={yearsTrading}
      onChange={(e) =>
        setYearsTrading(
          e.target.value
        )
      }
      style={inputStyle}
    />

    <input
      placeholder="Company House Number"
      value={companyHouseNumber}
      onChange={(e) =>
        setCompanyHouseNumber(
          e.target.value
        )
      }
      style={inputStyle}
    />

    <input
      placeholder="Company Address Line 1"
      value={companyAddress1}
      onChange={(e) =>
        setCompanyAddress1(
          e.target.value
        )
      }
      style={inputStyle}
    />

    <input
      placeholder="Company Address Line 2"
      value={companyAddress2}
      onChange={(e) =>
        setCompanyAddress2(
          e.target.value
        )
      }
      style={inputStyle}
    />

    <input
      placeholder="Town / City"
      value={companyTownCity}
      onChange={(e) =>
        setCompanyTownCity(
          e.target.value
        )
      }
      style={inputStyle}
    />

    <input
      placeholder="Postcode"
      value={companyPostcode}
      onChange={(e) =>
        setCompanyPostcode(
          e.target.value
        )
      }
      style={inputStyle}
    />
<button
  onClick={() => setStep(9)}
  style={{
    background: "#d4af37",
    color: "#000",
    padding: "16px 36px",
    borderRadius: "12px",
    border: "none",
    fontWeight: 700,
  }}
>
  Continue →
</button>

</>
)}
{step === 9 && currentConfig && (
  <>
    <h3
      style={{
        color: "#d4af37",
        marginBottom: "20px",
      }}
    >
      Documents Available
    </h3>

    {currentConfig.documents.map(
      (item: string) => (
        <div
          key={item}
          onClick={() =>
            toggleDocument(item)
          }
          style={{
            marginBottom: "12px",
            padding: "20px",
            borderRadius: "18px",
            cursor: "pointer",
            background:
              documents.includes(item)
                ? "rgba(37,99,235,0.25)"
                : "#07153d",
            border:
              documents.includes(item)
                ? "2px solid #38bdf8"
                : "1px solid rgba(255,255,255,0.1)",
            display: "flex",
            justifyContent:
              "space-between",
          }}
        >
          <span>{item}</span>

          <span>
            {documents.includes(item)
              ? "✓"
              : "○"}
          </span>
        </div>
      )
    )}

    <button
      onClick={() => setStep(6)}
      style={{
        background: "#d4af37",
        color: "#000",
        padding: "16px 36px",
        borderRadius: "12px",
        border: "none",
        fontWeight: 700,
        marginTop: "20px",
      }}
    >
      Continue →
    </button>
  </>
)}
{step === 10 && (  <>
    <h3
      style={{
        color: "#38bdf8",
        marginBottom: "20px",
      }}
    >
      Review Summary
    </h3>

    <p>
      <strong>Purpose:</strong>{" "}
      {purpose}
    </p>

    <p>
      <strong>Product:</strong>{" "}
      {product}
    </p>

    <p>
      <strong>Applicant:</strong>{" "}
      {applicantType}
    </p>

    <hr
      style={{
        margin: "20px 0",
        borderColor:
          "rgba(255,255,255,0.1)",
      }}
    />

    <h4
      style={{
        color: "#d4af37",
        marginBottom: "15px",
      }}
    >
      Application Details
    </h4>

    {Object.entries(answers).map(
      ([key, value]) => (
        <p key={key}>
          <strong>{key}:</strong>{" "}
          {String(value)}
        </p>
      )
    )}

    <hr
      style={{
        margin: "20px 0",
        borderColor:
          "rgba(255,255,255,0.1)",
      }}
    />

    <h4
      style={{
        color: "#d4af37",
        marginBottom: "15px",
      }}
    >
      Documents
    </h4>

    {documents.map((doc) => (
      <p key={doc}>✓ {doc}</p>
    ))}

    <div
      style={{
        marginTop: "30px",
        display: "flex",
        gap: "10px",
      }}
    >
      <button
        onClick={() => {
          const application = {
            purpose,
            product,

            requirementDetails:
              answers,

            applicantType,

            documents,

            submittedAt:
              new Date().toISOString(),

            status: "Draft",
          };

          localStorage.setItem(
            "funderApplication",
            JSON.stringify(application)
          );

          alert(
            "Application saved successfully."
          );
        }}
        style={{
          background: "#d4af37",
          color: "#000",
          padding: "16px 24px",
          border: "none",
          borderRadius: "12px",
          cursor: "pointer",
          fontWeight: 700,
        }}
      >
        Submit
      </button>

      <button
        style={{
          background: "#07153d",
          color: "#fff",
          padding: "16px 24px",
          border:
            "1px solid rgba(255,255,255,0.15)",
          borderRadius: "12px",
        }}
      >
        Arrange Call
      </button>
    </div>
  </>
)}
      </div>
    </main>
  );
}
