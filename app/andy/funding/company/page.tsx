"use client";

import { useRouter } from "next/navigation";
import SequentialQuestions from "@/components/SequentialQuestions";

export default function CompanyPage() {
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
          title="Tell me more about you and your business"
          questions={[
            {
              key: "title",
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
              key: "firstName",
              label: "First name",
              required: true,
            },
            {
              key: "middleName",
              label: "Middle name",
              required: false,
            },
            {
              key: "lastName",
              label: "Surname",
              required: true,
            },
            {
              key: "position",
              label:
                "Position within the business",
              required: true,
              options: [
                "Director",
                "Managing Director",
                "Owner",
                "Partner",
                "Trustee",
                "Shareholder",
                "Chief Executive",
                "Other",
              ],
            },
            {
              key: "email",
              label: "Business email address",
              type: "email",
              required: true,
            },
            {
  key: "email",
  label: "Business email address",
  type: "email",
  required: true,
},
{
  key: "password",
  label: "Create a password",
  type: "password",
  required: true,
},
{
  key: "confirmPassword",
  label: "Confirm your password",
  type: "password",
  required: true,
},
{
  key: "phone",
  label: "Business mobile number",
  required: true,
},

            {
              key: "businessName",
              label:
                "Business / company name",
              required: true,
            },
            {
              key: "tradingName",
              label: "Trading name",
              required: false,
            },
            {
              key: "companyNumber",
              label: "Company number",
              required: true,
            },
            {
              key: "businessType",
              label: "Business type",
              required: true,
              options: [
                "Limited Company",
                "SPV",
                "Partnership",
                "Trust",
                "Sole Trader",
              ],
            },
            {
              key: "businessActivity",
              label:
                "What does the business do?",
              required: true,
            },

            {
              key: "businessAddress1",
              label:
                "Business address line 1",
              required: true,
            },
            {
              key: "businessAddress2",
              label:
                "Business address line 2",
              required: false,
            },
            {
              key: "businessTown",
              label: "Town / City",
              required: true,
            },
            {
              key: "businessCounty",
              label: "County",
              required: false,
            },
            {
              key: "businessPostcode",
              label: "Postcode",
              required: true,
            },
          ]}
          onBack={() =>
            router.push(
              "/andy/funding/applicant"
            )
          }
onComplete={(answers) => {
  if (
    answers.password !==
    answers.confirmPassword
  ) {
    alert(
      "Passwords do not match."
    );

    return;
  }

  if (
    answers.password.length < 8
  ) {
    alert(
      "Password must be at least 8 characters."
    );

    return;
  }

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
        "/andy/funding/requirement",
      updatedAt:
        new Date().toISOString(),
    })
  );

  router.push(
    "/andy/funding/requirement"
  );
}}
        />
      </div>
    </main>
  );
}
