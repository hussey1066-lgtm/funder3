export function buildJourney(context: any) {
  const sections: string[] = [];

  sections.push("business");

  if (context.applicantType !== "Personal") {
    sections.push("directors");
    sections.push("shareholders");
  }

  if (context.hasCorporateOwners) {
    sections.push("corporateShareholders");
    sections.push("ubos");
  }

  if (context.hasTrustOwners) {
    sections.push("trustees");
    sections.push("ubos");
  }

  if (context.hasPartnershipOwners) {
    sections.push("partners");
  }

  if (context.amount > 25000) {
    sections.push("guarantors");
  }

  if (context.secured) {
    sections.push("security");
  }

  if (
    context.amount > 100000 &&
    context.hasCorporateOwners
  ) {
    sections.push("crossGuarantees");
  }

  sections.push("declarations");

  return sections;
}
