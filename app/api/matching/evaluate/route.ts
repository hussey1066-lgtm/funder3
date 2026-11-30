import { NextResponse } from "next/server";

type Application = {
  loanAmount?: number;
  annualTurnover?: number;
  yearsTrading?: number;
  propertyValue?: number;
  existingDebt?: number;
  securityAvailable?: string;
};

type LenderRule = {
  lenderId: string;
  lenderName: string;
  minLoan: number;
  maxLoan: number;
  minYearsTrading: number;
  minTurnover: number;
  securityRequired: boolean;
  personalGuaranteeRequired: boolean;
  requiredDocuments: string[];
};

const lenders: LenderRule[] = [
  {
    lenderId: "abc-capital",
    lenderName: "ABC Capital",
    minLoan: 100000,
    maxLoan: 5000000,
    minYearsTrading: 2,
    minTurnover: 250000,
    securityRequired: true,
    personalGuaranteeRequired: true,
    requiredDocuments: [
      "Latest Accounts",
      "Bank Statements",
      "Property Valuation",
    ],
  },
  {
    lenderId: "bridge-one",
    lenderName: "Bridge One",
    minLoan: 50000,
    maxLoan: 10000000,
    minYearsTrading: 0,
    minTurnover: 0,
    securityRequired: true,
    personalGuaranteeRequired: false,
    requiredDocuments: [
      "Property Details",
      "Proof Of Identity",
    ],
  },
  {
    lenderId: "growth-lending",
    lenderName: "Growth Lending",
    minLoan: 25000,
    maxLoan: 500000,
    minYearsTrading: 1,
    minTurnover: 100000,
    securityRequired: false,
    personalGuaranteeRequired: true,
    requiredDocuments: [
      "Accounts",
      "Bank Statements",
    ],
  },
];

function evaluateLender(
  application: Application,
  lender: LenderRule
) {
  const reasons: string[] = [];
  const requirements: string[] = [];

  let status:
    | "strong_match"
    | "conditional_match"
    | "reduced_facility"
    | "declined" = "strong_match";

  let likelyAmount =
    Number(application.loanAmount || 0);

  if (
    likelyAmount < lender.minLoan
  ) {
    status = "declined";

    reasons.push(
      `Minimum facility is £${lender.minLoan.toLocaleString()}`
    );
  }

  if (
    likelyAmount > lender.maxLoan
  ) {
    status = "reduced_facility";

    reasons.push(
      `Maximum facility available is £${lender.maxLoan.toLocaleString()}`
    );

    likelyAmount =
      lender.maxLoan;
  }

  if (
    Number(
      application.yearsTrading || 0
    ) <
    lender.minYearsTrading
  ) {
    status = "declined";

    reasons.push(
      `Minimum trading history is ${lender.minYearsTrading} years`
    );
  }

  if (
    Number(
      application.annualTurnover || 0
    ) < lender.minTurnover
  ) {
    status = "declined";

    reasons.push(
      `Minimum turnover requirement is £${lender.minTurnover.toLocaleString()}`
    );
  }

  if (
    lender.securityRequired &&
    application.securityAvailable !==
      "Yes"
  ) {
    status = "declined";

    reasons.push(
      "Security is required"
    );
  }

  if (
    lender.personalGuaranteeRequired
  ) {
    requirements.push(
      "Personal Guarantee"
    );
  }

  requirements.push(
    ...lender.requiredDocuments
  );

  const score =
    status === "strong_match"
      ? 100
      : status ===
        "conditional_match"
      ? 75
      : status ===
        "reduced_facility"
      ? 50
      : 0;

  return {
    lenderId:
      lender.lenderId,
    lenderName:
      lender.lenderName,
    status,
    score,
    requestedAmount:
      application.loanAmount,
    likelyAmount,
    reasons,
    requirements,
  };
}

export async function POST(
  request: Request
) {
  try {
    const application =
      await request.json();

    const matches =
      lenders.map((lender) =>
        evaluateLender(
          application,
          lender
        )
      );

    const sorted =
      matches.sort(
        (a, b) =>
          b.score - a.score
      );

    return NextResponse.json({
      success: true,
      totalMatches:
        sorted.length,
      matches: sorted,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to evaluate application",
      },
      {
        status: 500,
      }
    );
  }
}
