export const servicesRoutes = {
  marketplace: "services",
  code: "SERVICES",
  title: "Services",

  children: [
    {
      code: "A",
      title: "Legal Services",
      slug: "/services/legal",

      children: [
        {
          code: "AA",
          title: "Property Law",
          slug: "/services/legal/property-law",
        },
        {
          code: "AB",
          title: "Commercial Law",
          slug: "/services/legal/commercial-law",
        },
        {
          code: "AC",
          title: "Business Sales",
          slug: "/services/legal/business-sales",
        },
        {
          code: "AD",
          title: "Conveyancing",
          slug: "/services/legal/conveyancing",
        },
        {
          code: "AE",
          title: "Contract Law",
          slug: "/services/legal/contracts",
        },
        {
          code: "AF",
          title: "Joint Ventures",
          slug: "/services/legal/joint-ventures",
        }
      ],

      crossRoutes: [
        "/property",
        "/businesses",
        "/investors",
        "/funding"
      ]
    },

    {
      code: "B",
      title: "Accounting & Tax",
      slug: "/services/accounting",

      children: [
        {
          code: "BA",
          title: "Business Accounting",
          slug: "/services/accounting/business",
        },
        {
          code: "BB",
          title: "Property Accounting",
          slug: "/services/accounting/property",
        },
        {
          code: "BC",
          title: "Tax Planning",
          slug: "/services/accounting/tax-planning",
        },
        {
          code: "BD",
          title: "Business Valuation",
          slug: "/services/accounting/valuation",
        },
        {
          code: "BE",
          title: "Due Diligence",
          slug: "/services/accounting/due-diligence",
        }
      ],

      crossRoutes: [
        "/property",
        "/businesses",
        "/investors"
      ]
    },

    {
      code: "C",
      title: "Finance Services",
      slug: "/services/finance",

      children: [
        {
          code: "CA",
          title: "Mortgage Brokers",
          slug: "/services/finance/mortgages",
        },
        {
          code: "CB",
          title: "Business Finance Brokers",
          slug: "/services/finance/business-finance",
        },
        {
          code: "CC",
          title: "Commercial Finance",
          slug: "/services/finance/commercial",
        },
        {
          code: "CD",
          title: "Financial Planning",
          slug: "/services/finance/planning",
        },
        {
          code: "CE",
          title: "Investment Advice",
          slug: "/services/finance/investment-advice",
        }
      ],

      crossRoutes: [
        "/funding",
        "/property",
        "/investors",
        "/aftercare"
      ]
    },

    {
      code: "D",
      title: "Property Services",
      slug: "/services/property",

      children: [
        {
          code: "DA",
          title: "Estate Agents",
          slug: "/services/property/estate-agents",
        },
        {
          code: "DB",
          title: "Property Managers",
          slug: "/services/property/property-managers",
        },
        {
          code: "DC",
          title: "Surveyors",
          slug: "/services/property/surveyors",
        },
        {
          code: "DD",
          title: "Architects",
          slug: "/services/property/architects",
        },
        {
          code: "DE",
          title: "Town Planning",
          slug: "/services/property/planning",
        },
        {
          code: "DF",
          title: "Construction Services",
          slug: "/services/property/construction",
        }
      ],

      crossRoutes: [
        "/property",
        "/funding/property",
        "/aftercare"
      ]
    },

    {
      code: "E",
      title: "Business Services",
      slug: "/services/business",

      children: [
        {
          code: "EA",
          title: "Business Consultants",
          slug: "/services/business/consultants",
        },
        {
          code: "EB",
          title: "Marketing Agencies",
          slug: "/services/business/marketing",
        },
        {
          code: "EC",
          title: "Recruitment",
          slug: "/services/business/recruitment",
        },
        {
          code: "ED",
          title: "Technology Services",
          slug: "/services/business/technology",
        },
        {
          code: "EE",
          title: "HR Services",
          slug: "/services/business/hr",
        },
        {
          code: "EF",
          title: "Business Coaching",
          slug: "/services/business/coaching",
        }
      ],

      crossRoutes: [
        "/businesses",
        "/funding/business",
        "/aftercare"
      ]
    },

    {
      code: "F",
      title: "Agricultural Services",
      slug: "/services/agriculture",

      children: [
        {
          code: "FA",
          title: "Farm Management",
          slug: "/services/agriculture/farm-management",
        },
        {
          code: "FB",
          title: "Agronomy",
          slug: "/services/agriculture/agronomy",
        },
        {
          code: "FC",
          title: "Irrigation Services",
          slug: "/services/agriculture/irrigation",
        },
        {
          code: "FD",
          title: "Agricultural Consultants",
          slug: "/services/agriculture/consultants",
        },
        {
          code: "FE",
          title: "Solar Farm Services",
          slug: "/services/agriculture/solar",
        }
      ],

      crossRoutes: [
        "/property/residential/land/agricultural",
        "/funding/agriculture",
        "/investors/joint-ventures/agriculture"
      ]
    },

    {
      code: "G",
      title: "Insurance",
      slug: "/services/insurance",

      children: [
        {
          code: "GA",
          title: "Property Insurance",
          slug: "/services/insurance/property",
        },
        {
          code: "GB",
          title: "Business Insurance",
          slug: "/services/insurance/business",
        },
        {
          code: "GC",
          title: "Landlord Insurance",
          slug: "/services/insurance/landlord",
        },
        {
          code: "GD",
          title: "Professional Indemnity",
          slug: "/services/insurance/professional",
        },
        {
          code: "GE",
          title: "Life Insurance",
          slug: "/services/insurance/life",
        }
      ],

      crossRoutes: [
        "/property",
        "/businesses",
        "/aftercare"
      ]
    },

    {
      code: "H",
      title: "Become A Service Provider",
      slug: "/services/provider",

      children: [
        {
          code: "HA",
          title: "Create Profile",
          slug: "/services/provider/create-profile",
        },
        {
          code: "HB",
          title: "Advertise Services",
          slug: "/services/provider/advertise",
        },
        {
          code: "HC",
          title: "Receive Leads",
          slug: "/services/provider/leads",
        },
        {
          code: "HD",
          title: "Partner Programme",
          slug: "/services/provider/partners",
        }
      ]
    }
  ]
};

export default servicesRoutes;
