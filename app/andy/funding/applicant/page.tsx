"use client";

import { useRouter } from "next/navigation";
import SequentialChoices from "@/components/SequentialChoices";

export default function ApplicantPage() {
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

        <SequentialChoices
          title="Who is making this application?"
          questions={[
            {
              key: "applicantType",
              question:
                "Please select the applicant type",
              options: [
                "Individual",
                "Sole Trader",
                "Partnership",
                "Limited Company",
                "SPV",
                "Trust",
              ],
            },
          ]}
          onBack={() =>
            router.push("/andy/funding")
          }
          onComplete={(answers) => {
            const applicantType =
              answers.applicantType;

            const applicationType = [
              "Partnership",
              "Limited Company",
              "SPV",
              "Trust",
            ].includes(applicantType)
              ? "commercial"
              : "personal";

            const existing =
              JSON.parse(
                localStorage.getItem(
                  "funder3-application"
                ) || "{}"
              );

            const nextRoute =
              applicationType ===
              "commercial"
                ? "/andy/funding/company"
                : "/andy/funding/about";

            localStorage.setItem(
              "funder3-application",
              JSON.stringify({
                ...existing,
                ...answers,
                applicationType,
                currentRoute:
                  nextRoute,
                updatedAt:
                  new Date().toISOString(),
              })
            );

            router.push(nextRoute);
          }}
        />
      </div>
    </main>
  );
}
