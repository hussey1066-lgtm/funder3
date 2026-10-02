export const businessRoutes = {
  marketplace: "businesses",
  code: "BUSINESS",
  title: "Businesses",

  children: [
    {
      code: "A",
      title: "Buy Business",
      slug: "/businesses/buy",

      children: [
        {
          code: "AA",
          title: "Hospitality",
          slug: "/businesses/buy/hospitality",
        },
        {
          code: "AB",
          title: "Retail",
          slug: "/businesses/buy/retail",
        },
        {
          code: "AC",
          title: "Manufacturing",
          slug: "/businesses/buy/manufacturing",
        },
        {
          code: "AD",
          title: "Technology",
          slug: "/businesses/buy/technology",
        },
        {
          code: "AE",
          title: "Healthcare",
          slug: "/businesses/buy/healthcare",
        },
        {
          code: "AF",
          title: "Transport & Logistics",
          slug: "/businesses/buy/transport",
        },
        {
          code: "AG",
          title: "Construction",
          slug: "/businesses/buy/construction",
        },
        {
          code: "AH",
          title: "Agriculture",
          slug: "/businesses/buy/agriculture",
        }
      ],

      crossRoutes: [
        "/funding/business-finance",
        "/investors",
        "/services/legal",
        "/services/accounting",
        "/aftercare"
      ]
    },

    {
      code: "B",
      title: "Sell Business",
      slug: "/businesses/sell",

      children: [
        {
          code: "BA",
          title: "Business Valuation",
          slug: "/businesses/sell/valuation"
        },
        {
          code: "BB",
          title: "Compare Similar Businesses",
          slug: "/businesses/sell/comparisons"
        },
        {
          code: "BC",
          title: "Market Insights",
          slug: "/businesses/sell/market-insights"
        },
        {
          code: "BD",
          title: "Create Listing",
          slug: "/businesses/sell/create-listing"
        }
      ],

      crossRoutes: [
        "/investors",
        "/services/legal",
        "/services/accounting",
        "/funding",
        "/aftercare"
      ]
    },

    {
      code: "C",
      title: "Franchise",
      slug: "/businesses/franchise",

      children: [
        {
          code: "CA",
          title: "Buy Franchise",
          slug: "/businesses/franchise/buy"
        },
        {
          code: "CB",
          title: "Sell Franchise",
          slug: "/businesses/franchise/sell"
        },
        {
          code: "CC",
          title: "Franchise Opportunities",
          slug: "/businesses/franchise/opportunities"
        }
      ],

      crossRoutes: [
        "/funding",
        "/services",
        "/aftercare"
      ]
    },

    {
      code: "D",
      title: "Joint Ventures",
      slug: "/businesses/joint-ventures",

      children: [
        {
          code: "DA",
          title: "Seeking Partner",
          slug: "/businesses/joint-ventures/seek-partner"
        },
        {
          code: "DB",
          title: "Investment Opportunity",
          slug: "/businesses/joint-ventures/investment"
        },
        {
          code: "DC",
          title: "Strategic Alliance",
          slug: "/businesses/joint-ventures/strategic-alliance"
        }
      ],

      crossRoutes: [
        "/investors",
        "/funding",
        "/services"
      ]
    },

    {
      code: "E",
      title: "Raise Capital",
      slug: "/businesses/raise-capital",

      children: [
        {
          code: "EA",
          title: "Startup Capital",
          slug: "/businesses/raise-capital/startup"
        },
        {
          code: "EB",
          title: "Growth Capital",
          slug: "/businesses/raise-capital/growth"
        },
        {
          code: "EC",
          title: "Acquisition Capital",
          slug: "/businesses/raise-capital/acquisition"
        },
        {
          code: "ED",
          title: "Working Capital",
          slug: "/businesses/raise-capital/working-capital"
        }
      ],

      crossRoutes: [
        "/investors",
        "/funding/business-finance",
        "/services/accounting",
        "/services/legal"
      ]
    },

    {
      code: "F",
      title: "Business Services",
      slug: "/businesses/services",

      children: [
        {
          code: "FA",
          title: "Legal",
          slug: "/businesses/services/legal"
        },
        {
          code: "FB",
          title: "Accounting",
          slug: "/businesses/services/accounting"
        },
        {
          code: "FC",
          title: "Marketing",
          slug: "/businesses/services/marketing"
        },
        {
          code: "FD",
          title: "Technology",
          slug: "/businesses/services/technology"
        },
        {
          code: "FE",
          title: "HR & Recruitment",
          slug: "/businesses/services/hr"
        },
        {
          code: "FF",
          title: "Business Consulting",
          slug: "/businesses/services/consulting"
        }
      ]
    }
  ]
};

export default businessRoutes;
