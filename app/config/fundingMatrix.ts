export interface FundingProduct {
  name: string;
  purpose: "personal" | "commercial";

  documents: string[];

  fields: {
    id: string;
    label: string;
    type: "text" | "number";
  }[];
}

export const fundingMatrix: Record<
  string,
  FundingProduct
> = {
  "Residential Mortgage": {
    name: "Residential Mortgage",
    purpose: "personal",

    documents: [
      "Passport / Driving Licence",
      "Proof Of Address",
      "Payslips",
      "Bank Statements",
      "P60",
    ],

    fields: [
      {
        id: "propertyValue",
        label: "Property Value (£)",
        type: "number",
      },
      {
        id: "purchasePrice",
        label: "Purchase Price (£)",
        type: "number",
      },
      {
        id: "deposit",
        label: "Deposit Available (£)",
        type: "number",
      },
      {
        id: "loanAmount",
        label: "Mortgage Required (£)",
        type: "number",
      },
    ],
  },

  Remortgage: {
    name: "Remortgage",
    purpose: "personal",

    documents: [
      "Passport / Driving Licence",
      "Proof Of Address",
      "Mortgage Statement",
      "Bank Statements",
    ],

    fields: [
      {
        id: "propertyValue",
        label: "Property Value (£)",
        type: "number",
      },
      {
        id: "mortgageBalance",
        label: "Current Mortgage Balance (£)",
        type: "number",
      },
      {
        id: "loanAmount",
        label: "Required Loan (£)",
        type: "number",
      },
    ],
  },

  "Buy To Let": {
    name: "Buy To Let",
    purpose: "personal",

    documents: [
      "Passport / Driving Licence",
      "Proof Of Address",
      "Bank Statements",
      "Rental Income Evidence",
      "Property Details",
    ],

    fields: [
      {
        id: "propertyValue",
        label: "Property Value (£)",
        type: "number",
      },
      {
        id: "purchasePrice",
        label: "Purchase Price (£)",
        type: "number",
      },
      {
        id: "deposit",
        label: "Deposit Available (£)",
        type: "number",
      },
    ],
  },

  "Personal Loan": {
    name: "Personal Loan",
    purpose: "personal",

    documents: [
      "Passport / Driving Licence",
      "Proof Of Address",
      "Payslips",
      "Bank Statements",
    ],

    fields: [
      {
        id: "loanAmount",
        label: "Loan Amount (£)",
        type: "number",
      },
    ],
  },

  "Business Loan": {
    name: "Business Loan",
    purpose: "commercial",

    documents: [
      "Director ID",
      "Business Bank Statements",
      "Company Accounts",
      "Management Accounts",
      "Business Plan",
    ],

    fields: [
      {
        id: "loanAmount",
        label: "Funding Required (£)",
        type: "number",
      },
      {
        id: "businessName",
        label: "Business Name",
        type: "text",
      },
    ],
  },

  "Commercial Mortgage": {
    name: "Commercial Mortgage",
    purpose: "commercial",

    documents: [
      "Director ID",
      "Business Bank Statements",
      "Company Accounts",
      "Property Information",
      "Asset & Liability Statement",
    ],

    fields: [
      {
        id: "propertyAddress",
        label: "Property Address",
        type: "text",
      },
      {
        id: "propertyValue",
        label: "Property Value (£)",
        type: "number",
      },
    ],
  },

  "Bridging Finance": {
    name: "Bridging Finance",
    purpose: "commercial",

    documents: [
      "Identification",
      "Proof Of Address",
      "Bank Statements",
      "Property Information",
      "Valuation Report",
    ],

    fields: [
      {
        id: "propertyAddress",
        label: "Property Address",
        type: "text",
      },
      {
        id: "propertyValue",
        label: "Property Value (£)",
        type: "number",
      },
      {
        id: "purchasePrice",
        label: "Purchase Price (£)",
        type: "number",
      },
      {
        id: "loanAmount",
        label: "Loan Required (£)",
        type: "number",
      },
    ],
  },

  "Development Finance": {
    name: "Development Finance",
    purpose: "commercial",

    documents: [
      "Planning Permission",
      "Schedule Of Works",
      "Development Appraisal",
      "Bank Statements",
    ],

    fields: [
      {
        id: "gdv",
        label: "GDV (£)",
        type: "number",
      },
      {
        id: "buildCosts",
        label: "Build Costs (£)",
        type: "number",
      },
    ],
  },

  "Asset Finance": {
    name: "Asset Finance",
    purpose: "commercial",

    documents: [
      "Asset Quotation",
      "Company Accounts",
      "Bank Statements",
    ],

    fields: [
      {
        id: "assetValue",
        label: "Asset Value (£)",
        type: "number",
      },
    ],
  },

  "Invoice Finance": {
    name: "Invoice Finance",
    purpose: "commercial",

    documents: [
      "Accounts",
      "Aged Debtor Report",
      "Bank Statements",
    ],

    fields: [
      {
        id: "facilityAmount",
        label: "Facility Required (£)",
        type: "number",
      },
    ],
  },

  "Investment Raise": {
    name: "Investment Raise",
    purpose: "commercial",

    documents: [
      "Business Plan",
      "Pitch Deck",
      "Financial Forecasts",
      "Management Profiles",
    ],

    fields: [
      {
        id: "investmentAmount",
        label: "Investment Required (£)",
        type: "number",
      },
    ],
  },
};
