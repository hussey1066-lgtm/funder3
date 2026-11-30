"use client";

import { useRouter } from "next/navigation";
import SequentialQuestions from "@/components/SequentialQuestions";

export default function DirectorsPage() {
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
          title="Primary Director Information"
          questions={[
            {
              key: "directorTitle",
              label: "Title",
              required: true,
            },
            {
              key: "directorFirstName",
              label: "First name",
              required: true,
            },
            {
              key: "directorMiddleName",
              label: "Middle name",
              required: false,
            },
            {
              key: "directorLastName",
              label: "Surname",
              required: true,
            },
            {
              key: "directorDob",
              label: "Date of birth",
              type: "date",
              required: true,
            },
            {
              key: "directorEmail",
              label: "Email address",
              type: "email",
              required: true,
            },
            {
              key: "directorPhone",
              label: "Mobile number",
              required: true,
            },
            {
              key: "directorHouseNumber",
              label:
                "Current address house number/building name",
              required: true,
            },
            {
              key: "directorAddressLine1",
              label:
                "Current address line 1",
              required: true,
            },
            {
              key: "directorAddressLine2",
              label:
                "Current address line 2",
              required: false,
            },
            {
              key: "directorTownCity",
              label:
                "Current town or city",
              required: true,
            },
            {
              key: "directorPostcode",
              label:
                "Current postcode",
              required: true,
            },
            {
              key: "directorHomeownerStatus",
              label:
                "Homeowner status (Owner, Mortgage, Tenant etc.)",
              required: true,
            },
            {
              key: "directorYearsAtAddress",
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
              key: "directorOwnership",
              label:
                "Ownership percentage",
              required: true,
            },
            {
              key: "directorGuarantor",
              label:
                "Personal guarantor? (Yes / No)",
              required: true,
            },
          ]}
          onBack={() =>
            router.push(
              "/andy/funding/company"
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
                  "/andy/funding/shareholders",
                updatedAt:
                  new Date().toISOString(),
              })
            );

            router.push(
              "/andy/funding/shareholders"
            );
          }}
        />
      </div>
    </main>
  );
}
