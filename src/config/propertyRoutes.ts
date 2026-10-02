export const propertyRoutes = {
  marketplace: "property",
  code: "PROPERTY",
  title: "Property",
  children: [
    {
      code: "A",
      title: "Residential",
      slug: "/property/residential",
      children: [
        {
          code: "AA",
          title: "Property",
          slug: "/property/residential/property",
          children: [
            {
              code: "AAA",
              title: "Buy",
              slug: "/property/residential/property/buy",
              crossRoutes: [
                "/funding/home-finance",
                "/services/legal",
                "/services/conveyancing",
                "/aftercare",
              ],
            },
            {
              code: "AAB",
              title: "Sell",
              slug: "/property/residential/property/sell",
              crossRoutes: [
                "/investors",
                "/funding",
                "/services",
                "/aftercare",
              ],
            },
            {
              code: "AAC",
              title: "Rent",
              slug: "/property/residential/property/rent",
              crossRoutes: [
                "/services",
                "/services/insurance",
                "/aftercare",
              ],
            },
          ],
        },

        {
          code: "AB",
          title: "Land",
          slug: "/property/residential/land",
          children: [
            {
              code: "ABA",
              title: "Residential Land",
              slug: "/property/residential/land/residential",
            },
            {
              code: "ABB",
              title: "Agricultural Land",
              slug: "/property/residential/land/agricultural",
              children: [
                {
                  code: "ABBA",
                  title: "Buy",
                  slug: "/property/residential/land/agricultural/buy",
                  crossRoutes: [
                    "/funding/agricultural",
                    "/investors/agriculture",
                    "/services",
                  ],
                },
                {
                  code: "ABBB",
                  title: "Sell",
                  slug: "/property/residential/land/agricultural/sell",
                  crossRoutes: [
                    "/investors/agriculture",
                    "/funding/agricultural",
                    "/services",
                  ],
                },
                {
                  code: "ABBC",
                  title: "Rent",
                  slug: "/property/residential/land/agricultural/rent",
                  crossRoutes: [
                    "/services/agricultural",
                  ],
                },
                {
                  code: "ABBD",
                  title: "Joint Venture",
                  slug: "/property/residential/land/agricultural/joint-venture",
                  crossRoutes: [
                    "/investors",
                    "/funding",
                    "/services",
                    "/aftercare",
                  ],
                },
              ],
            },
            {
              code: "ABC",
              title: "Lifestyle Blocks",
              slug: "/property/residential/land/lifestyle",
            },
          ],
        },

        {
          code: "AC",
          title: "Development Lots",
          slug: "/property/residential/development-lots",
          children: [
            {
              code: "ACA",
              title: "Buy",
              slug: "/property/residential/development-lots/buy",
              crossRoutes: ["/funding/development"],
            },
            {
              code: "ACB",
              title: "Sell",
              slug: "/property/residential/development-lots/sell",
              crossRoutes: ["/investors"],
            },
            {
              code: "ACC",
              title: "Joint Venture",
              slug: "/property/residential/development-lots/joint-venture",
              crossRoutes: [
                "/investors",
                "/funding",
                "/services",
                "/aftercare",
              ],
            },
          ],
        },
      ],
    },

    {
      code: "B",
      title: "Commercial",
      slug: "/property/commercial",
      children: [
        {
          code: "BA",
          title: "Property",
          slug: "/property/commercial/property",
          children: [
            {
              code: "BAA",
              title: "Buy",
              slug: "/property/commercial/property/buy",
              categories: [
                "Retail",
                "Office",
                "Industrial",
                "Hospitality",
                "Mixed Use",
              ],
              crossRoutes: [
                "/funding/commercial",
                "/services/legal",
                "/aftercare",
              ],
            },
            {
              code: "BAB",
              title: "Sell",
              slug: "/property/commercial/property/sell",
              crossRoutes: [
                "/investors",
                "/funding",
                "/services",
              ],
            },
            {
              code: "BAC",
              title: "Rent",
              slug: "/property/commercial/property/rent",
              crossRoutes: [
                "/services",
                "/services/insurance",
                "/aftercare",
              ],
            },
          ],
        },

        {
          code: "BB",
          title: "Land",
          slug: "/property/commercial/land",
          children: [
            {
              code: "BBA",
              title: "Buy",
              slug: "/property/commercial/land/buy",
            },
            {
              code: "BBB",
              title: "Sell",
              slug: "/property/commercial/land/sell",
            },
            {
              code: "BBC",
              title: "Lease",
              slug: "/property/commercial/land/lease",
            },

            {
              code: "BBD",
              title: "Agricultural Land",
              slug: "/property/commercial/land/agricultural",
              children: [
                {
                  code: "BBDA",
                  title: "Buy",
                  slug: "/property/commercial/land/agricultural/buy",
                },
                {
                  code: "BBDB",
                  title: "Sell",
                  slug: "/property/commercial/land/agricultural/sell",
                },
                {
                  code: "BBDC",
                  title: "Rent",
                  slug: "/property/commercial/land/agricultural/rent",
                },
                {
                  code: "BBDD",
                  title: "Joint Venture",
                  slug: "/property/commercial/land/agricultural/joint-venture",
                },
              ],
            },
          ],
        },

        {
          code: "BC",
          title: "Development Lots",
          slug: "/property/commercial/development-lots",
          children: [
            {
              code: "BCA",
              title: "Buy",
              slug: "/property/commercial/development-lots/buy",
            },
            {
              code: "BCB",
              title: "Sell",
              slug: "/property/commercial/development-lots/sell",
            },
            {
              code: "BCC",
              title: "Joint Venture",
              slug: "/property/commercial/development-lots/joint-venture",
              crossRoutes: [
                "/investors",
                "/funding",
                "/services",
                "/aftercare",
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default propertyRoutes;
