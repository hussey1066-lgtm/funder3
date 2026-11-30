export const questionMatrix = {
  personal: {
    "Residential Mortgage": {
      applicantOptions: [
        "Employed",
        "Self Employed",
        "Retired",
        "Contractor",
      ],

      fields: [
        {
          key: "propertyValue",
          label: "Property Value (£)",
          type: "currency",
          required: true,
        },
        {
          key: "purchasePrice",
          label: "Purchase Price (£)",
          type: "currency",
          required: true,
        },
        {
          key: "depositAmount",
          label: "Deposit Available (£)",
          type: "currency",
          required: true,
        },
      ],

      documents: [
        "Identification",
        "Proof Of Address",
        "Payslips",
        "Bank Statements",
        "P60",
      ],
    },

    "Remortgage": {
      applicantOptions: [
        "Employed",
        "Self Employed",
        "Retired",
      ],

      fields: [
        {
          key: "propertyValue",
          label: "Property Value (£)",
          type: "currency",
          required: true,
        },
        {
          key: "mortgageBalance",
          label: "Mortgage Balance (£)",
          type: "currency",
          required: true,
        },
        {
          key: "additionalFunds",
          label: "Additional Funds Required (£)",
          type: "currency",
          required: false,
        },
      ],

      documents: [
        "Identification",
        "Proof Of Address",
        "Mortgage Statement",
        "Bank Statements",
      ],
    },

    "Buy To Let": {
      applicantOptions: [
        "Employed",
        "Self Employed",
        "Portfolio Landlord",
      ],

      fields: [
        {
          key: "propertyValue",
          label: "Property Value (£)",
          type: "currency",
          required: true,
        },
        {
          key: "purchasePrice",
          label: "Purchase Price (£)",
          type: "currency",
          required: true,
        },
        {
          key: "expectedRentalIncome",
          label: "Expected Rental Income (£)",
          type: "currency",
          required: true,
        },
      ],

      documents: [
        "Identification",
        "Proof Of Address",
        "Bank Statements",
        "Rental Evidence",
      ],
    },

    "Personal Loan": {
      applicantOptions: [
        "Employed",
        "Self Employed",
        "Retired",
      ],

      fields: [
        {
          key: "loanAmount",
          label: "Loan Amount (£)",
          type: "currency",
          required: true,
        },
        {
          key: "purposeOfFunds",
          label: "Purpose Of Funds",
          type: "text",
          required: true,
        },
      ],

      documents: [
        "Identification",
        "Proof Of Address",
        "Payslips",
        "Bank Statements",
      ],
    },
  },

  commercial: {
    "Business Loan": {
      applicantOptions: [
        "Limited Company",
        "Partnership",
        "SPV",
      ],

      fields: [
        {
          key: "loanAmount",
          label: "Loan Amount (£)",
          type: "currency",
          required: true,
        },
        {
          key: "purposeOfFunds",
          label: "Purpose Of Funds",
          type: "text",
          required: true,
        },
        {
          key: "turnover",
          label: "Annual Turnover (£)",
          type: "currency",
          required: true,
        },
        {
          key: "profit",
          label: "Net Profit (£)",
          type: "currency",
          required: true,
        },
      ],

      documents: [
        "Identification",
        "Bank Statements",
        "Company Accounts",
        "Management Accounts",
      ],
    },

    "Commercial Mortgage": {
      applicantOptions: [
        "Limited Company",
        "Partnership",
        "SPV",
      ],

      fields: [
        {
          key: "propertyValue",
          label: "Property Value (£)",
          type: "currency",
          required: true,
        },
        {
          key: "purchasePrice",
          label: "Purchase Price (£)",
          type: "currency",
          required: true,
        },
        {
          key: "loanRequired",
          label: "Loan Required (£)",
          type: "currency",
          required: true,
        },
      ],

      documents: [
        "Identification",
        "Bank Statements",
        "Property Information",
      ],
    },

    "Bridging Finance": {
      applicantOptions: [
        "Individual",
        "Limited Company",
        "SPV",
        "Partnership",
      ],

      fields: [
        {
          key: "propertyAddress",
          label: "Property Address",
          type: "text",
          required: true,
        },
        {
          key: "propertyValue",
          label: "Property Value (£)",
          type: "currency",
          required: true,
        },
        {
          key: "purchasePrice",
          label: "Purchase Price (£)",
          type: "currency",
          required: true,
        },
        {
          key: "loanRequired",
          label: "Loan Required (£)",
          type: "currency",
          required: true,
        },
      ],

      documents: [
        "Identification",
        "Proof Of Address",
        "Bank Statements",
        "Property Information",
      ],
    },

    "Development Finance": {
      applicantOptions: [
        "Developer",
        "Limited Company",
        "SPV",
      ],

      fields: [
        {
          key: "siteAddress",
          label: "Site Address",
          type: "text",
          required: true,
        },
        {
          key: "buildCost",
          label: "Build Cost (£)",
          type: "currency",
          required: true,
        },
        {
          key: "gdv",
          label: "GDV (£)",
          type: "currency",
          required: true,
        },
        {
          key: "loanRequired",
          label: "Loan Required (£)",
          type: "currency",
          required: true,
        },
      ],

      documents: [
        "Planning Permission",
        "Development Appraisal",
        "Bank Statements",
      ],
    },

    "Asset Finance": {
      applicantOptions: [
        "Limited Company",
        "Partnership",
      ],

      fields: [
        {
          key: "assetType",
          label: "Asset Type",
          type: "text",
          required: true,
        },
        {
          key: "assetValue",
          label: "Asset Value (£)",
          type: "currency",
          required: true,
        },
        {
          key: "financeRequired",
          label: "Finance Required (£)",
          type: "currency",
          required: true,
        },
      ],

      documents: [
        "Asset Quotation",
        "Bank Statements",
        "Company Accounts",
      ],
    },

    "Invoice Finance": {
      applicantOptions: [
        "Limited Company",
      ],

      fields: [
        {
          key: "turnover",
          label: "Annual Turnover (£)",
          type: "currency",
          required: true,
        },
        {
          key: "averageInvoiceValue",
          label: "Average Invoice Value (£)",
          type: "currency",
          required: true,
        },
        {
          key: "facilityRequired",
          label: "Facility Required (£)",
          type: "currency",
          required: true,
        },
      ],

      documents: [
        "Aged Debtor Report",
        "Bank Statements",
        "Company Accounts",
      ],
    },

    "Investment Raise": {
      applicantOptions: [
        "Startup",
        "Growth Business",
      ],

      fields: [
        {
          key: "investmentRequired",
          label: "Investment Required (£)",
          type: "currency",
          required: true,
        },
        {
          key: "companyValuation",
          label: "Company Valuation (£)",
          type: "currency",
          required: true,
        },
        {
          key: "useOfFunds",
          label: "Use Of Funds",
          type: "text",
          required: true,
        },
      ],

      documents: [
        "Pitch Deck",
        "Business Plan",
        "Financial Forecasts",
      ],
    },
  },
};
