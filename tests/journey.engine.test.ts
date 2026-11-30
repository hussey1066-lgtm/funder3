import { describe, expect, it } from "vitest";
import { buildJourney } from "@/lib/journey/engine";

describe("Journey Engine", () => {
  it("builds personal journey", () => {
    const journey = buildJourney({
      applicantType: "Personal",
      productType: "Personal Loan",
      amount: 10000,
      hasCorporateOwners: false,
      hasTrustOwners: false,
      hasPartnershipOwners: false,
      secured: false,
    });

    expect(journey).toContain("declarations");
    expect(journey).not.toContain("directors");
  });

  it("requires directors for companies", () => {
    const journey = buildJourney({
      applicantType: "Limited Company",
      productType: "Business Loan",
      amount: 25000,
      hasCorporateOwners: false,
      hasTrustOwners: false,
      hasPartnershipOwners: false,
      secured: false,
    });

    expect(journey).toContain("directors");
    expect(journey).toContain("shareholders");
  });

  it("requires guarantors over threshold", () => {
    const journey = buildJourney({
      applicantType: "Limited Company",
      productType: "Business Loan",
      amount: 50000,
      hasCorporateOwners: false,
      hasTrustOwners: false,
      hasPartnershipOwners: false,
      secured: false,
    });

    expect(journey).toContain("guarantors");
  });

  it("requires trustees for trust ownership", () => {
    const journey = buildJourney({
      applicantType: "Limited Company",
      productType: "Business Loan",
      amount: 75000,
      hasCorporateOwners: false,
      hasTrustOwners: true,
      hasPartnershipOwners: false,
      secured: false,
    });

    expect(journey).toContain("trustees");
    expect(journey).toContain("ubos");
  });

  it("requires partners for partnerships", () => {
    const journey = buildJourney({
      applicantType: "Partnership",
      productType: "Business Loan",
      amount: 75000,
      hasCorporateOwners: false,
      hasTrustOwners: false,
      hasPartnershipOwners: true,
      secured: false,
    });

    expect(journey).toContain("partners");
  });

  it("requires corporate shareholder journey", () => {
    const journey = buildJourney({
      applicantType: "Limited Company",
      productType: "Business Loan",
      amount: 75000,
      hasCorporateOwners: true,
      hasTrustOwners: false,
      hasPartnershipOwners: false,
      secured: false,
    });

    expect(journey).toContain("corporateShareholders");
    expect(journey).toContain("ubos");
  });

  it("requires cross guarantees", () => {
    const journey = buildJourney({
      applicantType: "Limited Company",
      productType: "Business Loan",
      amount: 250000,
      hasCorporateOwners: true,
      hasTrustOwners: false,
      hasPartnershipOwners: false,
      secured: false,
    });

    expect(journey).toContain("crossGuarantees");
  });

  it("requires security section when secured", () => {
    const journey = buildJourney({
      applicantType: "Limited Company",
      productType: "Commercial Mortgage",
      amount: 350000,
      hasCorporateOwners: false,
      hasTrustOwners: false,
      hasPartnershipOwners: false,
      secured: true,
    });

    expect(journey).toContain("security");
  });

  it("always finishes with declarations", () => {
    const journey = buildJourney({
      applicantType: "Limited Company",
      productType: "Business Loan",
      amount: 50000,
      hasCorporateOwners: false,
      hasTrustOwners: false,
      hasPartnershipOwners: false,
      secured: false,
    });

    expect(
      journey[journey.length - 1]
    ).toBe("declarations");
  });
});
