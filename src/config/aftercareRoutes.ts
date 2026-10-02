export const aftercareRoutes = {
  marketplace: "aftercare",
  code: "AFTERCARE",
  title: "Aftercare",

  children: [
    {
      code: "A",
      title: "Property Aftercare",
      slug: "/aftercare/property",

      children: [
        {
          code: "AA",
          title: "Refinancing",
          slug: "/aftercare/property/refinancing",
        },
        {
          code: "AB",
          title: "Property Insurance",
          slug: "/aftercare/property/insurance",
        },
        {
          code: "AC",
          title: "Property Improvements",
          slug: "/aftercare/property/improvements",
        },
        {
          code: "AD",
          title: "Investment Property Review",
          slug: "/aftercare/property/review",
        },
        {
          code: "AE",
          title: "Property Portfolio Growth",
          slug: "/aftercare/property/portfolio",
        }
      ],

      crossRoutes: [
        "/property",
        "/funding/property",
        "/investors",
        "/services/property"
      ]
    },

    {
      code: "B",
      title: "Business Aftercare",
      slug: "/aftercare/business",

      children: [
        {
          code: "BA",
          title: "Business Growth",
          slug: "/aftercare/business/growth",
        },
        {
          code: "BB",
          title: "Expansion Funding",
          slug: "/aftercare/business/expansion-funding",
        },
        {
          code: "BC",
          title: "Business Insurance",
          slug: "/aftercare/business/insurance",
        },
        {
          code: "BD",
          title: "Acquisition Opportunities",
          slug: "/aftercare/business/acquisitions",
        },
        {
          code: "BE",
          title: "Exit Planning",
          slug: "/aftercare/business/exit-planning",
        }
      ],

      crossRoutes: [
        "/businesses",
        "/funding/business",
        "/investors",
        "/services/business"
      ]
    },

    {
      code: "C",
      title: "Investor Aftercare",
      slug: "/aftercare/investors",

      children: [
        {
          code: "CA",
          title: "Portfolio Review",
          slug: "/aftercare/investors/portfolio-review",
        },
        {
          code: "CB",
          title: "New Opportunities",
          slug: "/aftercare/investors/opportunities",
        },
        {
          code: "CC",
          title: "Risk Assessment",
          slug: "/aftercare/investors/risk",
        },
        {
          code: "CD",
          title: "Wealth Building",
          slug: "/aftercare/investors/wealth-building",
        },
        {
          code: "CE",
          title: "Capital Reallocation",
          slug: "/aftercare/investors/reallocation",
        }
      ],

      crossRoutes: [
        "/investors",
        "/property",
        "/businesses",
        "/funding"
      ]
    },

    {
      code: "D",
      title: "Funding Aftercare",
      slug: "/aftercare/funding",

      children: [
        {
          code: "DA",
          title: "Loan Review",
          slug: "/aftercare/funding/loan-review",
        },
        {
          code: "DB",
          title: "Refinance Options",
          slug: "/aftercare/funding/refinance",
        },
        {
          code: "DC",
          title: "Debt Consolidation",
          slug: "/aftercare/funding/consolidation",
        },
        {
          code: "DD",
          title: "Funding Upgrades",
          slug: "/aftercare/funding/upgrades",
        }
      ],

      crossRoutes: [
        "/funding",
        "/property",
        "/businesses"
      ]
    },

    {
      code: "E",
      title: "Agricultural Aftercare",
      slug: "/aftercare/agriculture",

      children: [
        {
          code: "EA",
          title: "Farm Expansion",
          slug: "/aftercare/agriculture/farm-expansion",
        },
        {
          code: "EB",
          title: "Additional Land",
          slug: "/aftercare/agriculture/additional-land",
        },
        {
          code: "EC",
          title: "Equipment Upgrades",
          slug: "/aftercare/agriculture/equipment",
        },
        {
          code: "ED",
          title: "Solar Opportunities",
          slug: "/aftercare/agriculture/solar",
        },
        {
          code: "EE",
          title: "Investor Partnerships",
          slug: "/aftercare/agriculture/investors",
        }
      ],

      crossRoutes: [
        "/property/residential/land/agricultural",
        "/funding/agriculture",
        "/investors/joint-ventures/agriculture",
        "/services/agriculture"
      ]
    },

    {
      code: "F",
      title: "Wealth & Lifestyle",
      slug: "/aftercare/wealth",

      children: [
        {
          code: "FA",
          title: "Wealth Planning",
          slug: "/aftercare/wealth/planning",
        },
        {
          code: "FB",
          title: "Retirement Planning",
          slug: "/aftercare/wealth/retirement",
        },
        {
          code: "FC",
          title: "Investment Strategy",
          slug: "/aftercare/wealth/investment-strategy",
        },
        {
          code: "FD",
          title: "Estate Planning",
          slug: "/aftercare/wealth/estate-planning",
        }
      ],

      crossRoutes: [
        "/investors",
        "/services/finance",
        "/property"
      ]
    },

    {
      code: "G",
      title: "Andy Check-In",
      slug: "/aftercare/andy",

      children: [
        {
          code: "GA",
          title: "30 Day Review",
          slug: "/aftercare/andy/30-day-review",
        },
        {
          code: "GB",
          title: "90 Day Review",
          slug: "/aftercare/andy/90-day-review",
        },
        {
          code: "GC",
          title: "Annual Review",
          slug: "/aftercare/andy/annual-review",
        },
        {
          code: "GD",
          title: "Opportunity Alerts",
          slug: "/aftercare/andy/opportunity-alerts",
        }
      ]
    }
  ]
};

export default aftercareRoutes;
