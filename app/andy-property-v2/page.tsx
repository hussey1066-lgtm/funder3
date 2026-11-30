"use client";

import { useState } from "react";

export default function AndyPropertyV2() {
  const [step, setStep] = useState(1);

  const [country, setCountry] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [finance, setFinance] = useState("");
  const [timeline, setTimeline] = useState("");
  const [selectedProperty, setSelectedProperty] = useState("");
const [propertyCategory, setPropertyCategory] = useState("");
  const cardStyle: React.CSSProperties = {
    width: "100%",
    padding: "24px",
    marginBottom: "16px",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer",
    color: "#fff",
    textAlign: "left",
    fontSize: "18px",
    fontWeight: 600,
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "0 auto",
        padding: "20px",
      }}
    >
      {step === 1 && (
        <>
          <div
            style={{
              background: "#111827",
              color: "#ffffff",
              padding: "24px",
              borderRadius: "20px",
              marginBottom: "20px",
            }}
          >
            <h2>🤖 Andy</h2>

            <p>
              I can see you've chosen Property.
            </p>

            <p>
              What would you like to do today?
            </p>
          </div>
<button
  style={{
    ...cardStyle,
    background: "#2563eb",
  }}
  onClick={() => setStep(2)}
>
  <div
    style={{
      fontSize: "20px",
      fontWeight: 700,
    }}
  >
    🏡 BUY PROPERTY
  </div>

  <div
    style={{
      fontSize: "14px",
      marginTop: "6px",
    }}
  >
    Residential • Commercial • Land
  </div>
</button>


<button
  style={{
    ...cardStyle,
    background: "#9333ea",
  }}
>
  <div
    style={{
      fontSize: "20px",
      fontWeight: 700,
    }}
  >
    🔑 RENT PROPERTY
  </div>

  <div
    style={{
      fontSize: "14px",
      marginTop: "6px",
    }}
  >
    Residential • Commercial • Land
  </div>
</button>

<button
  style={{
    ...cardStyle,
    background: "#d97706",
  }}
>
  <div
    style={{
      fontSize: "20px",
      fontWeight: 700,
    }}
  >
    📣 LIST FOR SALE OR RENT
  </div>

  <div
    style={{
      fontSize: "14px",
      marginTop: "6px",
    }}
  >
    Residential • Commercial • Land
  </div>
</button>
</>
)}
{step === 2 && (
  <>
    <h2>What type of property?</h2>

    <button
      style={{
        ...cardStyle,
        background: "#2563eb",
      }}
      onClick={() => {
        setPropertyCategory("Residential");
        setStep(3);
      }}
    >
      🏠 Residential
      <br />
      Houses • Apartments • Villas
    </button>

    <button
      style={{
        ...cardStyle,
        background: "#16a34a",
      }}
      onClick={() => {
        setPropertyCategory("Commercial");
        setStep(11);
      }}
    >
      🏢 Commercial
      <br />
      Office • Retail • Industrial
    </button>

    <button
      style={{
        ...cardStyle,
        background: "#ca8a04",
      }}
      onClick={() => {
        setPropertyCategory("Land & Farms");
        setStep(12);
      }}
    >
      🌱 Land & Farms
      <br />
      Agricultural • Development • Farms
    </button>
  </>
)}
      {step === 3 && (
        <>
          <div
            style={{
              background: "#111827",
              color: "#ffffff",
              padding: "24px",
              borderRadius: "20px",
              marginBottom: "20px",
            }}
          >
            <h2>🤖 Andy</h2>

            <p>
              Which country are you interested in?
            </p>
          </div>

          <button
            style={{
              ...cardStyle,
              background: "#2563eb",
            }}
            onClick={() => {
              setCountry("United Kingdom");
              setStep(4);
            }}
          >
            🇬🇧 United Kingdom
          </button>

          <button
            style={{
              ...cardStyle,
              background: "#16a34a",
            }}
            onClick={() => {
              setCountry("Australia");
              setStep(4);
            }}
          >
            🇦🇺 Australia
          </button>
        </>
      )}

      {step === 4 && (
        <>
          <h2>Which location interests you?</h2>

          {(country === "Australia"
            ? [
                "Sydney",
                "Melbourne",
                "Brisbane",
                "Perth",
              ]
            : [
                "London",
                "Manchester",
                "Birmingham",
                "Liverpool",
              ]).map((city) => (
            <button
              key={city}
              style={{
                ...cardStyle,
                background: "#374151",
              }}
              onClick={() => {
                setLocation(city);
                setStep(5);
              }}
            >
              📍 {city}
            </button>
          ))}
        </>
      )}

      {step === 5 && (
        <>
          <h2>What is your budget?</h2>

          {[
            "Under £250k",
            "£250k - £500k",
            "£500k - £1m",
            "£1m+",
          ].map((item) => (
            <button
              key={item}
              style={{
                ...cardStyle,
                background: "#1f2937",
              }}
              onClick={() => {
                setBudget(item);
                setStep(6);
              }}
            >
              💷 {item}
            </button>
          ))}
        </>
      )}

      {step === 6 && (
        <>
          <h2>How will you finance the purchase?</h2>

          {[
            "Mortgage",
            "Cash",
            "Investor Funding",
            "Not Yet Arranged",
          ].map((item) => (
            <button
              key={item}
              style={{
                ...cardStyle,
                background: "#111827",
              }}
              onClick={() => {
                setFinance(item);
                setStep(7);
              }}
            >
              🏦 {item}
            </button>
          ))}
        </>
      )}

{step === 7 && (
  <>
    <h2>When are you hoping to buy?</h2>

    {[
      "Immediately",
      "Within 3 Months",
      "Within 6 Months",
      "More Than 6 Months",
    ].map((item) => (
      <button
        key={item}
        style={{
          ...cardStyle,
          background: "#2563eb",
        }}
        onClick={() => {
          setTimeline(item);
          setStep(8);
        }}
      >
        📅 {item}
      </button>
    ))}
  </>
)}

{step === 8 && (
  <>
    <div
      style={{
        background: "#111827",
        color: "#fff",
        padding: "24px",
        borderRadius: "20px",
      }}
    >
      <h2>✅ Buyer Profile Created</h2>

      <p><strong>Country:</strong> {country}</p>
      <p><strong>Property Type:</strong> {propertyType}</p>
      <p><strong>Location:</strong> {location}</p>
      <p><strong>Budget:</strong> {budget}</p>
      <p><strong>Finance:</strong> {finance}</p>
      <p><strong>Timeline:</strong> {timeline}</p>

      <button
        style={{
          ...cardStyle,
          background: "#16a34a",
          marginTop: "20px",
        }}
        onClick={() => setStep(9)}
      >
        View Matching Properties
      </button>
    </div>
  </>
)}
      {step === 9 && (
        <>
          <h2>Matching Properties</h2>

          <div
            style={{
              background: "#111827",
              padding: "20px",
              borderRadius: "20px",
              marginBottom: "20px",
            }}
          >
            <h3>Chelsea Apartment</h3>
            <p>📍 London</p>
            <p>💷 £975,000</p>
            <p>🛏 2 Bedrooms</p>
            <p>🛁 2 Bathrooms</p>

            <button
              style={{
                ...cardStyle,
                background: "#2563eb",
                marginTop: "15px",
              }}
              onClick={() => {
                setSelectedProperty("Chelsea Apartment");
                setStep(10);
              }}
            >
              View Property
            </button>
          </div>

          <div
            style={{
              background: "#111827",
              padding: "20px",
              borderRadius: "20px",
              marginBottom: "20px",
            }}
          >
            <h3>Kensington Residence</h3>
            <p>📍 London</p>
            <p>💷 £1,250,000</p>
            <p>🛏 3 Bedrooms</p>
            <p>🛁 2 Bathrooms</p>

            <button
              style={{
                ...cardStyle,
                background: "#2563eb",
                marginTop: "15px",
              }}
              onClick={() => {
                setSelectedProperty("Kensington Residence");
                setStep(10);
              }}
            >
              View Property
            </button>
          </div>

          <div
            style={{
              background: "#111827",
              padding: "20px",
              borderRadius: "20px",
            }}
          >
            <h3>Manchester Investment Unit</h3>
            <p>📍 Manchester</p>
            <p>💷 £485,000</p>
            <p>🏢 Commercial</p>
            <p>📈 7.2% Yield</p>

            <button
              style={{
                ...cardStyle,
                background: "#2563eb",
                marginTop: "15px",
              }}
              onClick={() => {
                setSelectedProperty("Manchester Investment Unit");
                setStep(10);
              }}
            >
              View Property
            </button>
          </div>
        </>
      )}
      {step === 10 && (
        <>
          <h2>Property Details</h2>

          <div
            style={{
              background: "#111827",
              color: "#ffffff",
              padding: "24px",
              borderRadius: "20px",
            }}
          >
            <div
              style={{
                height: "250px",
                background: "#374151",
                borderRadius: "12px",
                marginBottom: "20px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "24px",
              }}
            >
              🏡 Property Image
            </div>

            <h2>{selectedProperty}</h2>

            <p>📍 Premium Location</p>

            <p>💷 Price Available On Request</p>

            <p>🛏 Bedrooms Available</p>

            <p>🛁 Bathrooms Available</p>

            <hr />

            <h3>Description</h3>

            <p>
              Detailed property information
              will appear here.
            </p>

            <h3>Features</h3>

            <ul>
              <li>Prime Location</li>
              <li>Transport Links</li>
              <li>Investment Potential</li>
              <li>Modern Finish</li>
            </ul>

            <button
              style={{
                ...cardStyle,
                background: "#16a34a",
              }}
            >
              Contact Agent
            </button>

            <button
              style={{
                ...cardStyle,
                background: "#2563eb",
              }}
            >
              Save Property
            </button>

            <button
              style={{
                ...cardStyle,
                background: "#6b7280",
              }}
              onClick={() => setStep(9)}
            >
              Back To Results
            </button>
          </div>
        </>
      )}
      {step === 11 && (
        <>
          <h2>Commercial Property</h2>

          <button
            style={{
              ...cardStyle,
              background: "#111827",
            }}
          >
            🏢 City Centre Office
            <br />
            Birmingham • £1,250,000
          </button>

          <button
            style={{
              ...cardStyle,
              background: "#111827",
            }}
          >
            🏬 Retail Unit
            <br />
            Leeds • £850,000
          </button>

          <button
            style={{
              ...cardStyle,
              background: "#111827",
            }}
          >
            🏭 Logistics Warehouse
            <br />
            Manchester • £2,400,000
          </button>
        </>
      )}

{step === 12 && (
  <>
    <h2>Land & Farms</h2>

    <div
      style={{
        background: "#111827",
        borderRadius: "20px",
        overflow: "hidden",
        marginBottom: "20px",
      }}
    >
      <div
        style={{
          height: "180px",
          background: "#374151",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "60px",
        }}
      >
        🚜
      </div>

      <div style={{ padding: "20px" }}>
        <h3>Agricultural Land</h3>
        <p>📍 Murcia</p>
        <p>💷 €825,000</p>

        <button
          style={{
            ...cardStyle,
            background: "#2563eb",
          }}
          onClick={() => {
            setSelectedProperty("Agricultural Land");
            setStep(10);
          }}
        >
          View Details
        </button>
      </div>
    </div>

    <div
      style={{
        background: "#111827",
        borderRadius: "20px",
        overflow: "hidden",
        marginBottom: "20px",
      }}
    >
      <div
        style={{
          height: "180px",
          background: "#374151",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "60px",
        }}
      >
        🐄
      </div>

      <div style={{ padding: "20px" }}>
        <h3>Olive Grove Estate</h3>
        <p>📍 Andalucia</p>
        <p>💷 €1,400,000</p>

        <button
          style={{
            ...cardStyle,
            background: "#2563eb",
          }}
          onClick={() => {
            setSelectedProperty("Olive Grove Estate");
            setStep(10);
          }}
        >
          View Details
        </button>
      </div>
    </div>

    <div
      style={{
        background: "#111827",
        borderRadius: "20px",
        overflow: "hidden",
        marginBottom: "20px",
      }}
    >
      <div
        style={{
          height: "180px",
          background: "#374151",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "60px",
        }}
      >
        🏗
      </div>

      <div style={{ padding: "20px" }}>
        <h3>Development Land</h3>
        <p>📍 Alicante</p>
        <p>💷 €450,000</p>

        <button
          style={{
            ...cardStyle,
            background: "#2563eb",
          }}
          onClick={() => {
            setSelectedProperty("Development Land");
            setStep(10);
          }}
        >
          View Details
        </button>
      </div>
    </div>

    <div
      style={{
        background: "#111827",
        borderRadius: "20px",
        overflow: "hidden",
        marginBottom: "20px",
      }}
    >
      <div
        style={{
          height: "180px",
          background: "#374151",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "60px",
        }}
      >
        ☀️
      </div>

      <div style={{ padding: "20px" }}>
        <h3>Solar Farm Site</h3>
        <p>📍 Murcia</p>
        <p>💷 €2,100,000</p>

        <button
          style={{
            ...cardStyle,
            background: "#2563eb",
          }}
          onClick={() => {
            setSelectedProperty("Solar Farm Site");
            setStep(10);
          }}
        >
          View Details
        </button>
      </div>
    </div>
  </>
)}
    </div>
  );
}
