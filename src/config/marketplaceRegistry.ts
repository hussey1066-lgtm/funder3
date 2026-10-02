import propertyRoutes from "./propertyRoutes";
import businessRoutes from "./businessRoutes";
import investorRoutes from "./investorRoutes";
import fundingRoutes from "./fundingRoutes";
import servicesRoutes from "./servicesRoutes";
import aftercareRoutes from "./aftercareRoutes";

export const marketplaceRegistry = {
  property: propertyRoutes,
  businesses: businessRoutes,
  investors: investorRoutes,
  funding: fundingRoutes,
  services: servicesRoutes,
  aftercare: aftercareRoutes,
};

export const marketplaceList = [
  propertyRoutes,
  businessRoutes,
  investorRoutes,
  fundingRoutes,
  servicesRoutes,
  aftercareRoutes,
];

export const getMarketplace = (marketplace: string) => {
  return marketplaceRegistry[
    marketplace as keyof typeof marketplaceRegistry
  ];
};

export const getAllMarketplaces = () => {
  return marketplaceList;
};

export const getMarketplaceSlugs = () => {
  return Object.values(marketplaceRegistry).map(
    (marketplace) => marketplace.marketplace
  );
};

export const findRouteBySlug = (
  slug: string,
  routes: any[] = marketplaceList
): any => {
  for (const route of routes) {
    if (route.slug === slug) {
      return route;
    }

    if (route.children?.length) {
      const found = findRouteBySlug(slug, route.children);

      if (found) {
        return found;
      }
    }
  }

  return null;
};

export const findRouteByCode = (
  code: string,
  routes: any[] = marketplaceList
): any => {
  for (const route of routes) {
    if (route.code === code) {
      return route;
    }

    if (route.children?.length) {
      const found = findRouteByCode(code, route.children);

      if (found) {
        return found;
      }
    }
  }

  return null;
};

export const getCrossRoutes = (slug: string) => {
  const route = findRouteBySlug(slug);

  if (!route) {
    return [];
  }

  return route.crossRoutes || [];
};

/*
|--------------------------------------------------------------------------
| Andy Routing Engine
|--------------------------------------------------------------------------
*/

export interface AndyContext {
  marketplace?: string;
  route?: string;
  listingId?: string;
  userIntent?: string;
}

export const getNextAndySuggestions = (
  context: AndyContext
): string[] => {
  const suggestions: string[] = [];

  switch (context.marketplace) {
    case "property":
      suggestions.push(
        "/funding/property",
        "/services/property",
        "/aftercare/property"
      );
      break;

    case "businesses":
      suggestions.push(
        "/funding/business",
        "/investors",
        "/services/business"
      );
      break;

    case "investors":
      suggestions.push(
        "/property",
        "/businesses",
        "/funding"
      );
      break;

    case "funding":
      suggestions.push(
        "/property",
        "/businesses",
        "/services/finance"
      );
      break;

    case "services":
      suggestions.push(
        "/property",
        "/businesses",
        "/aftercare"
      );
      break;

    case "aftercare":
      suggestions.push(
        "/investors",
        "/property",
        "/businesses"
      );
      break;

    default:
      break;
  }

  return suggestions;
};

/*
|--------------------------------------------------------------------------
| Homepage Wheel Registry
|--------------------------------------------------------------------------
*/

export const homepageWheel = [
  {
    id: "property",
    label: "Property",
    route: "/property",
    color: "#4F46E5",
  },
  {
    id: "businesses",
    label: "Businesses",
    route: "/businesses",
    color: "#14B8A6",
  },
  {
    id: "investors",
    label: "Investors",
    route: "/investors",
    color: "#F59E0B",
  },
  {
    id: "funding",
    label: "Funding",
    route: "/funding",
    color: "#10B981",
  },
  {
    id: "services",
    label: "Services",
    route: "/services",
    color: "#EC4899",
  },
  {
    id: "aftercare",
    label: "Aftercare",
    route: "/aftercare",
    color: "#6366F1",
  },
];

export default marketplaceRegistry;
