"use client";

import { useRouter } from "next/navigation";
import SequentialQuestions from "@/components/SequentialQuestions";

export default function ShareholdersPage() {
  const router = useRouter();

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
          title="Let's capture the principal shareholder details"
          questions={[
{
  key: "principalShareholderType",
  label: "Is the principal shareholder a:",
  required: true,
  options: [
    "Individual",
    "Limited Company",
    "Partnership",
    "LLP",
    "Trust",
    "SPV",
    "Other",
  ],
},
            {
              key: "shareholderTitle",
              label: "Title",
              required: true,
              options: [
                "Mr",
                "Mrs",
                "Miss",
                "Ms",
                "Dr",
                "Prof",
                "Other",
              ],
            },
            {
              key: "shareholderFirstName",
              label: "First name",
              required: true,
            },
            {
              key: "shareholderMiddleName",
              label: "Middle name",
              required: false,
            },
            {
              key: "shareholderLastName",
              label: "Surname",
              required: true,
            },
            {
              key: "shareholderDob",
              label: "Date of birth",
              type: "date",
              required: true,
            },
            {
              key: "shareholderEmail",
              label: "Email address",
              type: "email",
              required: true,
            },
            {
              key: "shareholderPhone",
              label: "Mobile number",
              required: true,
            },
            {
              key: "shareholderHouseNumber",
              label:
                "Current address house number/building name",
              required: true,
            },
            {
              key: "shareholderAddressLine1",
              label:
                "Current address line 1",
              required: true,
            },
            {
              key: "shareholderAddressLine2",
              label:
                "Current address line 2",
              required: false,
            },
            {
              key: "shareholderTownCity",
              label:
                "Current town or city",
              required: true,
            },
            {
              key: "shareholderPostcode",
              label:
                "Current postcode",
              required: true,
            },
            {
              key: "shareholderHomeownerStatus",
              label:
                "Homeowner status",
              required: true,
              options: [
                "Homeowner",
                "Mortgage",
                "Tenant",
                "Living With Family",
                "Company Accommodation",
              ],
            },
            {
              key: "shareholderYearsAtAddress",
              label:
                "Years at current address",
              required: true,
            },
            {
              key: "previousHouseNumber",
              label:
                "Previous address house number/building name",
              required: false,
            },
            {
              key: "previousAddressLine1",
              label:
                "Previous address line 1",
              required: false,
            },
            {
              key: "previousAddressLine2",
              label:
                "Previous address line 2",
              required: false,
            },
            {
              key: "previousTownCity",
              label:
                "Previous town or city",
              required: false,
            },
            {
              key: "previousPostcode",
              label:
                "Previous postcode",
              required: false,
            },
            {
              key: "previousYearsAtAddress",
              label:
                "Years at previous address",
              required: false,
            },
            {
              key: "shareholdingPercentage",
              label:
                "Shareholding percentage",
              required: true,
            },
            {
              key: "isPsc",
              label:
                "Person of Significant Control (PSC)?",
              required: true,
              options: [
                "Yes",
                "No",
              ],
            },
          ]}
          onBack={() =>
            router.push(
              "/andy/funding/directors"
            )
          }
          onComplete={(answers) => {
            const existing =
              JSON.parse(
                localStorage.getItem(
                  "funder3-application"
                ) || "{}"
              );

            localStorage.setItem(
              "funder3-application",
              JSON.stringify({
                ...existing,
                ...answers,
                currentRoute:
                  "/andy/funding/guarantors",
                updatedAt:
                  new Date().toISOString(),
              })
            );

            router.push(
              "/andy/funding/guarantors"
            );
          }}
        />
      </div>
    </main>
  );
}
