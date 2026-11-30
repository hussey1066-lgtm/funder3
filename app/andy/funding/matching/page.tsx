"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function MatchingPage() {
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

  const selectLender = (
    lender: string
  ) => {
    const data = JSON.parse(
      localStorage.getItem(
        "funder3-application"
      ) || "{}"
    );

    localStorage.setItem(
      "funder3-application",
      JSON.stringify({
        ...data,
        selectedLender: lender,
      })
    );

    router.push(
      "/andy/funding/consent"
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
          maxWidth: "480px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          <h1
            style={{
              color: "#38bdf8",
              marginBottom: "10px",
            }}
          >
            Andy Assessment
          </h1>

          <p>
            Funding Assessment Complete
          </p>
        </div>

        <div
          style={{
            background: "#07153d",
            borderRadius: "16px",
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              fontSize: "12px",
              opacity: 0.7,
            }}
          >
            REQUESTED FUNDING
          </div>

          <div
            style={{
              fontSize: "32px",
              fontWeight: 700,
              marginTop: "8px",
            }}
          >
            £
            {application?.fundingAmount ||
              "750,000"}
          </div>

          <div
            style={{
              marginTop: "8px",
            }}
          >
            {application?.fundingPurpose ||
              "Commercial Mortgage"}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3,1fr)",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              background:
                "#22c55e",
              borderRadius:
                "14px",
              padding:
                "15px",
              textAlign:
                "center",
            }}
          >
            <div
              style={{
                fontSize:
                  "28px",
                fontWeight:
                  700,
              }}
            >
              3
            </div>

            <div>Strong</div>
          </div>

          <div
            style={{
              background:
                "#f59e0b",
              borderRadius:
                "14px",
              padding:
                "15px",
              textAlign:
                "center",
            }}
          >
            <div
              style={{
                fontSize:
                  "28px",
                fontWeight:
                  700,
              }}
            >
              2
            </div>

            <div>
              Conditional
            </div>
          </div>

          <div
            style={{
              background:
                "#f97316",
              borderRadius:
                "14px",
              padding:
                "15px",
              textAlign:
                "center",
            }}
          >
            <div
              style={{
                fontSize:
                  "28px",
                fontWeight:
                  700,
              }}
            >
              1
            </div>

            <div>Reduced</div>
          </div>
        </div>

        <div
          style={{
            background:
              "#07153d",
            border:
              "2px solid #22c55e",
            borderRadius:
              "20px",
            padding:
              "20px",
            marginBottom:
              "20px",
          }}
        >
          <div
            style={{
              color:
                "#22c55e",
              fontWeight:
                700,
              marginBottom:
                "10px",
            }}
          >
            ⭐ ANDY RECOMMENDS
          </div>

          <h2>
            ABC Capital
          </h2>

          <div
            style={{
              marginTop:
                "12px",
            }}
          >
            Match Score:
            96%
          </div>

          <div>
            Available:
            £750,000
          </div>

          <div>
            Rate:
            From 6.95%
          </div>

          <div>
            Term:
            Up to 25 Years
          </div>

          <h3
            style={{
              marginTop:
                "15px",
            }}
          >
            Requirements
          </h3>

          <ul>
            <li>
              Latest Accounts
            </li>

            <li>
              Bank Statements
            </li>

            <li>
              Property Valuation
            </li>
          </ul>

          <button
            onClick={() =>
              selectLender(
                "ABC Capital"
              )
            }
            style={{
              width: "100%",
              padding:
                "14px",
              background:
                "#22c55e",
              color:
                "#000",
              border:
                "none",
              borderRadius:
                "12px",
              fontWeight:
                700,
              marginTop:
                "15px",
              cursor:
                "pointer",
            }}
          >
            Apply Now
          </button>
        </div>

        <div
          style={{
            background:
              "#07153d",
            borderRadius:
              "16px",
            padding:
              "20px",
            marginBottom:
              "15px",
          }}
        >
          <h3>
            Commercial Lending Group
          </h3>

          <p>
            Strong Match
          </p>

          <p>
            £800,000
            Available
          </p>

          <button>
            View Details
          </button>
        </div>

        <div
          style={{
            background:
              "#07153d",
            borderRadius:
              "16px",
            padding:
              "20px",
            marginBottom:
              "15px",
          }}
        >
          <h3>
            Specialist Capital
          </h3>

          <p>
            Conditional
            Match
          </p>

          <p>
            Personal
            Guarantee
            Required
          </p>

          <button>
            View Conditions
          </button>
        </div>

        <div
          style={{
            background:
              "#07153d",
            borderRadius:
              "16px",
            padding:
              "20px",
            marginBottom:
              "20px",
          }}
        >
          <h3>
            Growth Lending
          </h3>

          <p>
            Requested:
            £750,000
          </p>

          <p>
            Available:
            £500,000
          </p>

          <div>
            ██████████
            Requested
          </div>

          <div>
            ███████
            Available
          </div>
        </div>

        <div
          style={{
            background:
              "#07153d",
            borderRadius:
              "16px",
            padding:
              "20px",
            marginBottom:
              "20px",
          }}
        >
          <h3>
            Andy's View
          </h3>

          <p>
            Your requested
            funding appears
            achievable.
          </p>

          <p>
            Commercial
            mortgage
            lenders provide
            the strongest
            overall fit.
          </p>
        </div>

        <button
          onClick={() =>
            selectLender(
              "ABC Capital"
            )
          }
          style={{
            width: "100%",
            padding:
              "16px",
            background:
              "#d4af37",
            color: "#000",
            border: "none",
            borderRadius:
              "14px",
            fontWeight:
              700,
            marginBottom:
              "12px",
            cursor:
              "pointer",
          }}
        >
          Apply To
          Recommended
          Lender
        </button>

        <button
          style={{
            width: "100%",
            padding:
              "16px",
            background:
              "#07153d",
            color: "#fff",
            borderRadius:
              "14px",
            border:
              "1px solid rgba(255,255,255,0.15)",
            marginBottom:
              "12px",
          }}
        >
          Compare All
          Lenders
        </button>

        <button
          onClick={() =>
            router.push(
              "/andy/funding/review"
            )
          }
          style={{
            width: "100%",
            padding:
              "16px",
            background:
              "#07153d",
            color: "#fff",
            borderRadius:
              "14px",
            border:
              "1px solid rgba(255,255,255,0.15)",
          }}
        >
          Back
        </button>
      </div>
    </main>
  );
}
