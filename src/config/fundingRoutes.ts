export const fundingRoutes = {
  marketplace: "funding",
  code: "FUNDING",
  title: "Funding",

  children: [
    {
      code: "A",
      title: "Property Finance",
      slug: "/funding/property",

      children: [
        {
          code: "AA",
          title: "Home Loans",
          slug: "/funding/property/home-loans",
        },
        {
          code: "AB",
          title: "Investment Property",
          slug: "/funding/property/investment-property",
        },
        {
          code: "AC",
          title: "Commercial Property",
          slug: "/funding/property/commercial-property",
        },
        {
          code: "AD",
          title: "Construction Finance",
          slug: "/funding/property/construction",
        },
        {
          code: "AE",
          title: "Development Finance",
          slug: "/funding/property/development",
        },
        {
          code: "AF",
          title: "Refinancing",
          slug: "/funding/property/refinancing",
        }
      ],

      crossRoutes: [
        "/property",
        "/services/legal",
        "/services/accounting",
        "/aftercare"
      ]
    },

    {
      code: "B",
      title: "Business Finance",
      slug: "/funding/business",

      children: [
        {
          code: "BA",
          title: "Working Capital",
          slug: "/funding/business/working-capital",
        },
        {
          code: "BB",
          title: "Business Acquisition",
          slug: "/funding/business/acquisition",
        },
        {
          code: "BC",
          title: "Equipment Finance",
          slug: "/funding/business/equipment",
        },
        {
          code: "BD",
          title: "Expansion Finance",
          slug: "/funding/business/expansion",
        },
        {
          code: "BE",
          title: "Invoice Finance",
          slug: "/funding/business/invoice-finance",
        },
        {
          code: "BF",
          title: "Trade Finance",
          slug: "/funding/business/trade-finance",
        }
      ],

      crossRoutes: [
        "/businesses",
        "/investors",
        "/services/accounting",
        "/services/legal",
        "/aftercare"
      ]
    },

    {
      code: "C",
      title: "Asset Finance",
      slug: "/funding/assets",

      children: [
        {
          code: "CA",
          title: "Vehicles",
          slug: "/funding/assets/vehicles",
        },
        {
          code: "CB",
          title: "Plant & Equipment",
          slug: "/funding/assets/plant-equipment",
        },
        {
          code: "CC",
          title: "Agricultural Equipment",
          slug: "/funding/assets/agriculture",
        },
        {
          code: "CD",
          title: "Technology Equipment",
          slug: "/funding/assets/technology",
        },
        {
          code: "CE",
          title: "Marine Finance",
          slug: "/funding/assets/marine",
        }
      ],

      crossRoutes: [
        "/businesses",
        "/property",
        "/services"
      ]
    },

    {
      code: "D",
      title: "Private Funding",
      slug: "/funding/private",

      children: [
        {
          code: "DA",
          title: "Private Lenders",
          slug: "/funding/private/lenders",
        },
        {
          code: "DB",
          title: "Bridging Finance",
          slug: "/funding/private/bridging",
        },
        {
          code: "DC",
          title: "Short Term Finance",
          slug: "/funding/private/short-term",
        },
        {
          code: "DD",
          title: "Investor Funding",
          slug: "/funding/private/investor-funding",
        }
      ],

      crossRoutes: [
        "/investors",
        "/property",
        "/businesses"
      ]
    },

    {
      code: "E",
      title: "Agricultural Finance",
      slug: "/funding/agriculture",

      children: [
        {
          code: "EA",
          title: "Farm Acquisition",
          slug: "/funding/agriculture/farm-acquisition",
        },
        {
          code: "EB",
          title: "Equipment Finance",
          slug: "/funding/agriculture/equipment",
        },
        {
          code: "EC",
          title: "Crop Funding",
          slug: "/funding/agriculture/crop-funding",
        },
        {
          code: "ED",
          title: "Livestock Finance",
          slug: "/funding/agriculture/livestock",
        },
        {
          code: "EE",
          title: "Agricultural Development",
          slug: "/funding/agriculture/development",
        }
      ],

      crossRoutes: [
        "/property/residential/land/agricultural",
        "/investors/joint-ventures/agriculture",
        "/services"
      ]
    },

    {
      code: "F",
      title: "Funding Marketplace",
      slug: "/funding/marketplace",

      children: [
        {
          code: "FA",
          title: "Seeking Finance",
          slug: "/funding/marketplace/seeking-finance",
        },
        {
          code: "FB",
          title: "Lenders",
          slug: "/funding/marketplace/lenders",
        },
        {
          code: "FC",
          title: "Funding Opportunities",
          slug: "/funding/marketplace/opportunities",
        },
        {
          code: "FD",
          title: "Broker Directory",
          slug: "/funding/marketplace/brokers",
        }
      ]
    },

    {
      code: "G",
      title: "Become A Funder",
      slug: "/funding/become-a-funder",

      children: [
        {
          code: "GA",
          title: "Private Funder",
          slug: "/funding/become-a-funder/private",
        },
        {
          code: "GB",
          title: "Commercial Funder",
          slug: "/funding/become-a-funder/commercial",
        },
        {
          code: "GC",
          title: "Property Funder",
          slug: "/funding/become-a-funder/property",
        },
        {
          code: "GD",
          title: "Agricultural Funder",
          slug: "/funding/become-a-funder/agricultural",
        }
      ],

      crossRoutes: [
        "/investors",
        "/property",
        "/businesses"
      ]
    }
  ]
};

export default fundingRoutes;
