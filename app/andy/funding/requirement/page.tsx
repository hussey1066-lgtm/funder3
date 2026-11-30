"use client";

import { useRouter } from "next/navigation";
import SequentialQuestions from "@/components/SequentialQuestions";

export default function RequirementPage() {
  const router = useRouter();

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#020617,#07153d,#020617)",
        color: "#fff",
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
            marginBottom: "20px",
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
            marginBottom: "30px",
          }}
        >
          Andy AI
        </h1>

        <SequentialQuestions
          title="Tell me about the funding requirement"
          questions={[
            {
              key: "fundingAmount",
              label:
                "How much funding do you require (£)?",
              required: true,
            },
            {
              key: "fundingPurpose",
              label:
                "What is the purpose of the funding?",
              required: true,
              options: [
                "Property Purchase",
                "Property Refinance",
                "Working Capital",
                "Business Expansion",
                "Asset Purchase",
                "Development Finance",
                "Bridge Finance",
                "Debt Consolidation",
                "Tax Liability",
                "Investment",
                "Other",
              ],
            },
            {
              key: "requiredTimescale",
              label:
                "How quickly do you need the funds?",
              required: true,
              options: [
                "Immediately",
                "Within 30 Days",
                "Within 3 Months",
                "Within 6 Months",
                "More Than 6 Months",
              ],
            },
            {
              key: "requiredTerm",
              label:
                "How long do you need the funds for?",
              required: true,
              options: [
                "Less Than 6 Months",
                "6-12 Months",
                "1-2 Years",
                "2-5 Years",
                "5+ Years",
              ],
            },
            {
              key: "securityAvailable",
              label:
                "Will security be offered?",
              required: true,
              options: [
                "Yes",
                "No",
                "Unsure",
              ],
            },
            {
              key: "securityType",
              label:
                "Security type",
              required: false,
              options: [
                "Residential Property",
                "Commercial Property",
                "Land",
                "Development Site",
                "Business Assets",
                "Vehicles",
                "Debtor Book",
                "Other",
              ],
            },
            {
              key: "securityValue",
              label:
                "Estimated security value (£)",
              required: false,
            },
            {
              key: "existingBorrowing",
              label:
                "Existing borrowing against the security (£)",
              required: false,
            },
            {
              key: "propertyValue",
              label:
                "Estimated property value (£)",
              required: false,
            },
            {
              key: "depositAvailable",
              label:
                "Deposit available (£)",
              required: false,
            },
            {
              key: "annualIncome",
              label:
                "Annual income (£)",
              required: false,
            },
            {
              key: "annualTurnover",
              label:
                "Annual turnover (£)",
              required: false,
            },
            {
              key: "netProfit",
              label:
                "Net profit (£)",
              required: false,
            },
            {
              key: "additionalInformation",
              label:
                "Anything else you would like Andy to know?",
              required: false,
            },
          ]}
          onBack={() =>
            router.back()
          }
          onComplete={(answers) => {
            const existing =
              JSON.parse(
                localStorage.getItem(
                  "funder3-application"
                ) || "{}"
              );

            const application = {
              ...existing,
              ...answers,
              currentRoute:
                existing.applicationType ===
                "commercial"
                  ? "/andy/funding/directors"
                  : "/andy/funding/address",
              updatedAt:
                new Date().toISOString(),
            };

            localStorage.setItem(
              "funder3-application",
              JSON.stringify(
                application
              )
            );

            if (
              application.applicationType ===
              "commercial"
            ) {
              router.push(
                "/andy/funding/directors"
              );
            } else {
              router.push(
                "/andy/funding/address"
              );
            }
          }}
        />
      </div>
    </main>
  );
}
