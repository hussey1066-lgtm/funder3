export const investorRoutes = {
  marketplace: "investors",
  code: "INVESTORS",
  title: "Investors",

  children: [
    {
      code: "A",
      title: "Find Investments",
      slug: "/investors/find-investments",

      children: [
        {
          code: "AA",
          title: "Property Investments",
          slug: "/investors/find-investments/property",
        },
        {
          code: "AB",
          title: "Business Investments",
          slug: "/investors/find-investments/business",
        },
        {
          code: "AC",
          title: "Development Projects",
          slug: "/investors/find-investments/developments",
        },
        {
          code: "AD",
          title: "Joint Ventures",
          slug: "/investors/find-investments/joint-ventures",
        },
        {
          code: "AE",
          title: "Agricultural Projects",
          slug: "/investors/find-investments/agriculture",
        },
        {
          code: "AF",
          title: "Startups",
          slug: "/investors/find-investments/startups",
        }
      ],

      crossRoutes: [
        "/property",
        "/businesses",
        "/funding",
        "/services",
        "/aftercare"
      ]
    },

    {
      code: "B",
      title: "Become An Investor",
      slug: "/investors/become-investor",

      children: [
        {
          code: "BA",
          title: "Private Investor",
          slug: "/investors/become-investor/private"
        },
        {
          code: "BB",
          title: "Angel Investor",
          slug: "/investors/become-investor/angel"
        },
        {
          code: "BC",
          title: "Property Investor",
          slug: "/investors/become-investor/property"
        },
        {
          code: "BD",
          title: "Business Investor",
          slug: "/investors/become-investor/business"
        },
        {
          code: "BE",
          title: "Institutional Investor",
          slug: "/investors/become-investor/institutional"
        }
      ],

      crossRoutes: [
        "/property",
        "/businesses",
        "/funding"
      ]
    },

    {
      code: "C",
      title: "Raise Capital",
      slug: "/investors/raise-capital",

      children: [
        {
          code: "CA",
          title: "Property Development",
          slug: "/investors/raise-capital/property-development"
        },
        {
          code: "CB",
          title: "Business Expansion",
          slug: "/investors/raise-capital/business-expansion"
        },
        {
          code: "CC",
          title: "Startup Funding",
          slug: "/investors/raise-capital/startup-funding"
        },
        {
          code: "CD",
          title: "Agricultural Projects",
          slug: "/investors/raise-capital/agriculture"
        },
        {
          code: "CE",
          title: "Joint Venture Capital",
          slug: "/investors/raise-capital/joint-venture"
        }
      ],

      crossRoutes: [
        "/businesses/raise-capital",
        "/funding",
        "/property",
        "/services"
      ]
    },

    {
      code: "D",
      title: "Joint Ventures",
      slug: "/investors/joint-ventures",

      children: [
        {
          code: "DA",
          title: "Property Joint Ventures",
          slug: "/investors/joint-ventures/property"
        },
        {
          code: "DB",
          title: "Business Joint Ventures",
          slug: "/investors/joint-ventures/business"
        },
        {
          code: "DC",
          title: "Development Joint Ventures",
          slug: "/investors/joint-ventures/development"
        },
        {
          code: "DD",
          title: "Agricultural Joint Ventures",
          slug: "/investors/joint-ventures/agriculture"
        }
      ],

      crossRoutes: [
        "/property",
        "/businesses",
        "/funding"
      ]
    },

    {
      code: "E",
      title: "Investor Services",
      slug: "/investors/services",

      children: [
        {
          code: "EA",
          title: "Legal Services",
          slug: "/investors/services/legal"
        },
        {
          code: "EB",
          title: "Accounting",
          slug: "/investors/services/accounting"
        },
        {
          code: "EC",
          title: "Due Diligence",
          slug: "/investors/services/due-diligence"
        },
        {
          code: "ED",
          title: "Tax Planning",
          slug: "/investors/services/tax"
        },
        {
          code: "EE",
          title: "Portfolio Management",
          slug: "/investors/services/portfolio"
        }
      ]
    },

    {
      code: "F",
      title: "Investor Marketplace",
      slug: "/investors/marketplace",

      children: [
        {
          code: "FA",
          title: "Seeking Investors",
          slug: "/investors/marketplace/seeking-investors"
        },
        {
          code: "FB",
          title: "Investor Profiles",
          slug: "/investors/marketplace/investor-profiles"
        },
        {
          code: "FC",
          title: "Investment Opportunities",
          slug: "/investors/marketplace/opportunities"
        },
        {
          code: "FD",
          title: "Featured Projects",
          slug: "/investors/marketplace/featured-projects"
        }
      ]
    }
  ]
};

export default investorRoutes;
