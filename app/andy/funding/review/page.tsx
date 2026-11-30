"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ReviewPage() {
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

  if (!application) {
    return null;
  }

  const editField = (
    route: string
  ) => {
    localStorage.setItem(
      "andyReturnToReview",
      "true"
    );

    router.push(route);
  };

  const handleContinue = () => {
    localStorage.setItem(
      "funder3-application",
      JSON.stringify({
        ...application,
        currentRoute:
       "/andy/funding/matching",
        updatedAt:
          new Date().toISOString(),
      })
    );

    router.push(
      "/andy/funding/matching"
    );
  };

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
          background:
            "rgba(7,21,61,0.45)",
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
              border:
                "4px solid #d4af37",
            }}
          />
        </div>

        <h1
          style={{
            textAlign: "center",
            color: "#38bdf8",
            marginBottom: "15px",
          }}
        >
          Andy AI
        </h1>

        <h2
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          Let's review your application
        </h2>

        <div
          style={{
            background: "#07153d",
            borderRadius: "16px",
            padding: "24px",
            marginBottom: "20px",
          }}
        >
          <h3
            style={{
              color: "#d4af37",
            }}
          >
            Funding
          </h3>

          <p>
            <strong>Product:</strong>{" "}
            {application.product}
          </p>

          <button
            onClick={() =>
              editField(
                "/andy/funding"
              )
            }
          >
            Edit
          </button>
        </div>

        <div
          style={{
            background: "#07153d",
            borderRadius: "16px",
            padding: "24px",
            marginBottom: "20px",
          }}
        >
          <h3
            style={{
              color: "#d4af37",
            }}
          >
            Applicant
          </h3>

          <p>
            <strong>Type:</strong>{" "}
            {
              application
                .applicantType
            }
          </p>

          <button
            onClick={() =>
              editField(
                "/andy/funding/applicant"
              )
            }
          >
            Edit
          </button>
        </div>

        <div
          style={{
            background: "#07153d",
            borderRadius: "16px",
            padding: "24px",
            marginBottom: "20px",
          }}
        >
          <h3
            style={{
              color: "#d4af37",
            }}
          >
            About You
          </h3>

          <p>
            <strong>Name:</strong>{" "}
            {
              application.firstName
            }{" "}
            {application.middleName
              ? `${application.middleName} `
              : ""}
            {
              application.lastName
            }
          </p>

          <p>
            <strong>DOB:</strong>{" "}
            {
              application.dateOfBirth
            }
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {application.email}
          </p>

          <p>
            <strong>Phone:</strong>{" "}
            {application.phone}
          </p>

          <button
            onClick={() =>
              editField(
                "/andy/funding/about"
              )
            }
          >
            Edit
          </button>
        </div>

        <div
          style={{
            background: "#07153d",
            borderRadius: "16px",
            padding: "24px",
            marginBottom: "20px",
          }}
        >
          <h3
            style={{
              color: "#d4af37",
            }}
          >
            Address
          </h3>

          <p>
            {
              application.houseNumber
            }
          </p>

          <p>
            {
              application.addressLine1
            }
          </p>

          {application.addressLine2 && (
            <p>
              {
                application.addressLine2
              }
            </p>
          )}

          <p>
            {
              application.townCity
            }
          </p>

          <p>
            {
              application.postcode
            }
          </p>

          <button
            onClick={() =>
              editField(
                "/andy/funding/address"
              )
            }
          >
            Edit
          </button>
        </div>

        <div
          style={{
            background: "#07153d",
            borderRadius: "16px",
            padding: "24px",
            marginBottom: "20px",
          }}
        >
          <h3
            style={{
              color: "#d4af37",
            }}
          >
            Documents
          </h3>

          {application.documents?.map(
            (
              doc: string
            ) => (
              <p key={doc}>
                ✓ {doc}
              </p>
            )
          )}

          <button
            onClick={() =>
              editField(
                "/andy/funding/documents"
              )
            }
          >
            Edit
          </button>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            marginTop: "30px",
          }}
        >
          <button
            onClick={() =>
              router.push(
                "/andy/funding/documents"
              )
            }
            style={{
              background: "#07153d",
              color: "#fff",
              padding:
                "14px 24px",
              borderRadius:
                "12px",
              border:
                "1px solid rgba(255,255,255,0.15)",
            }}
          >
            ← Back
          </button>

          <button
            onClick={
              handleContinue
            }
            style={{
              background:
                "#d4af37",
              color: "#000",
              padding:
                "14px 24px",
              borderRadius:
                "12px",
              border: "none",
              fontWeight: 700,
            }}
          >
            Continue →
          </button>
        </div>
      </div>
    </main>
  );
}
