"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function PropertyResultsPage() {
  const router = useRouter();

  const [application, setApplication] =
    useState<any>(null);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem(
        "funder3-application"
      ) || "{}"
    );

    setApplication(data);
  }, []);

  const properties = [
    {
      id: 1,
      title: "Modern Family Home",
      location: "Manchester",
      price: "£250,000",
      image:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
    },
    {
      id: 2,
      title: "City Centre Apartment",
      location:
        "Manchester City Centre",
      price: "£285,000",
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
    },
    {
      id: 3,
      title: "Luxury Detached Villa",
      location:
        "Greater Manchester",
      price: "£320,000",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    },
  ];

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
          maxWidth: "500px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          <img
            src="/images/rs=w_600,h_600,cg_true.webp"
            alt="Andy"
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              border:
                "3px solid #d4af37",
            }}
          />

          <h1
            style={{
              color: "#38bdf8",
              marginTop: "20px",
            }}
          >
            Andy Property Match
          </h1>
        </div>

        <div
          style={{
            background: "#07153d",
            borderRadius: "18px",
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          <h2>Search Summary</h2>

          <p>
            Property Type:{" "}
            <strong>
              {application?.propertyType ||
                "Residential"}
            </strong>
          </p>

          <p>
            Location:{" "}
            <strong>
              {application?.searchLocation ||
                "Anywhere"}
            </strong>
          </p>

          <p>
            Budget:{" "}
            <strong>
              {application?.propertyBudget ||
                "Not Provided"}
            </strong>
          </p>
        </div>

        <div
          style={{
            background: "#07153d",
            borderLeft:
              "4px solid #38bdf8",
            padding: "20px",
            borderRadius: "16px",
            marginBottom: "20px",
          }}
        >
          <h3>Andy's View</h3>

          <p>
            Based on your search
            criteria I've identified
            some properties that may
            suit your requirements.
          </p>
        </div>

        {properties.map(
          (property) => (
            <div
              key={property.id}
              style={{
                background:
                  "#07153d",
                borderRadius:
                  "18px",
                overflow:
                  "hidden",
                marginBottom:
                  "20px",
                boxShadow:
                  "0 10px 25px rgba(0,0,0,0.25)",
              }}
            >
              <img
                src={
                  property.image
                }
                alt={
                  property.title
                }
                style={{
                  width:
                    "100%",
                  height:
                    "220px",
                  objectFit:
                    "cover",
                }}
              />

              <div
                style={{
                  padding:
                    "20px",
                }}
              >
                <h3
                  style={{
                    marginTop: 0,
                  }}
                >
                  {
                    property.title
                  }
                </h3>

                <p>
                  📍{" "}
                  {
                    property.location
                  }
                </p>

                <p
                  style={{
                    color:
                      "#d4af37",
                    fontWeight:
                      700,
                    fontSize:
                      "20px",
                  }}
                >
                  {
                    property.price
                  }
                </p>

                <button
                  style={{
                    width:
                      "100%",
                    padding:
                      "14px",
                    background:
                      "#d4af37",
                    color:
                      "#000",
                    border:
                      "none",
                    borderRadius:
                      "12px",
                    fontWeight:
                      700,
                    cursor:
                      "pointer",
                  }}
                >
                  View Property
                </button>
              </div>
            </div>
          )
        )}

        <button
          onClick={() =>
            router.push(
              "/andy/property/buy"
            )
          }
          style={{
            width: "100%",
            padding: "16px",
            background:
              "#d4af37",
            color: "#000",
            border: "none",
            borderRadius:
              "14px",
            fontWeight: 700,
            marginBottom: "12px",
            cursor: "pointer",
          }}
        >
          Refine Search
        </button>

        <button
          onClick={() =>
            router.push(
              "/andy/funding"
            )
          }
          style={{
            width: "100%",
            padding: "16px",
            background:
              "#07153d",
            color: "#fff",
            border:
              "1px solid rgba(255,255,255,0.15)",
            borderRadius:
              "14px",
            cursor: "pointer",
          }}
        >
          Explore Funding Options
        </button>
      </div>
    </main>
  );
}
