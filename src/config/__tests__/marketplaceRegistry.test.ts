import {
  marketplaceRegistry,
  marketplaceList,
  getMarketplace,
  getAllMarketplaces,
  getMarketplaceSlugs,
  findRouteBySlug,
  findRouteByCode,
  getCrossRoutes,
  getNextAndySuggestions,
  homepageWheel,
} from "../marketplaceRegistry";

describe("Marketplace Registry", () => {
  test("registry exists", () => {
    expect(marketplaceRegistry).toBeDefined();
  });

  test("contains six marketplaces", () => {
    expect(Object.keys(marketplaceRegistry)).toHaveLength(6);
  });

  test("returns property marketplace", () => {
    const property = getMarketplace("property");

    expect(property).toBeDefined();
    expect(property.marketplace).toBe("property");
  });

  test("returns businesses marketplace", () => {
    const businesses = getMarketplace("businesses");

    expect(businesses).toBeDefined();
    expect(businesses.marketplace).toBe("businesses");
  });

  test("returns all marketplaces", () => {
    const marketplaces = getAllMarketplaces();

    expect(Array.isArray(marketplaces)).toBe(true);
    expect(marketplaces.length).toBe(6);
  });

  test("returns marketplace slugs", () => {
    const slugs = getMarketplaceSlugs();

    expect(slugs).toContain("property");
    expect(slugs).toContain("businesses");
    expect(slugs).toContain("investors");
    expect(slugs).toContain("funding");
    expect(slugs).toContain("services");
    expect(slugs).toContain("aftercare");
  });

  test("homepage wheel contains six bubbles", () => {
    expect(homepageWheel.length).toBe(6);
  });
});

describe("Route Lookup", () => {
  test("find route by code", () => {
    const route = findRouteByCode("AAA");

    expect(route).toBeTruthy();
    expect(route.code).toBe("AAA");
  });

  test("find property buy route", () => {
    const route = findRouteBySlug(
      "/property/residential/property/buy"
    );

    expect(route).toBeTruthy();
    expect(route.slug).toBe(
      "/property/residential/property/buy"
    );
  });

  test("find agricultural JV route", () => {
    const route = findRouteBySlug(
      "/property/residential/land/agricultural/joint-venture"
    );

    expect(route).toBeTruthy();
  });

  test("unknown route returns null", () => {
    const route = findRouteBySlug("/unknown");

    expect(route).toBeNull();
  });

  test("unknown code returns null", () => {
    const route = findRouteByCode("ZZZZ");

    expect(route).toBeNull();
  });
});

describe("Cross Routes", () => {
  test("property buy contains funding route", () => {
    const routes = getCrossRoutes(
      "/property/residential/property/buy"
    );

    expect(routes).toContain(
      "/funding/home-finance"
    );
  });

  test("commercial property buy contains aftercare", () => {
    const routes = getCrossRoutes(
      "/property/commercial/property/buy"
    );

    expect(routes).toContain("/aftercare");
  });

  test("returns empty array when route not found", () => {
    const routes = getCrossRoutes("/invalid");

    expect(routes).toEqual([]);
  });
});

describe("Andy Routing Engine", () => {
  test("property routes to funding", () => {
    const suggestions = getNextAndySuggestions({
      marketplace: "property",
    });

    expect(suggestions).toContain(
      "/funding/property"
    );
  });

  test("business routes to investors", () => {
    const suggestions = getNextAndySuggestions({
      marketplace: "businesses",
    });

    expect(suggestions).toContain(
      "/investors"
    );
  });

  test("investors route to property", () => {
    const suggestions = getNextAndySuggestions({
      marketplace: "investors",
    });

    expect(suggestions).toContain(
      "/property"
    );
  });

  test("funding routes to services", () => {
    const suggestions = getNextAndySuggestions({
      marketplace: "funding",
    });

    expect(suggestions).toContain(
      "/services/finance"
    );
  });

  test("aftercare routes to investors", () => {
    const suggestions = getNextAndySuggestions({
      marketplace: "aftercare",
    });

    expect(suggestions).toContain(
      "/investors"
    );
  });

  test("unknown marketplace returns empty suggestions", () => {
    const suggestions = getNextAndySuggestions({
      marketplace: "unknown",
    });

    expect(suggestions).toEqual([]);
  });
});

describe("Route Integrity", () => {
  test("all marketplace roots exist", () => {
    marketplaceList.forEach((marketplace) => {
      expect(marketplace.marketplace).toBeTruthy();
      expect(marketplace.code).toBeTruthy();
      expect(marketplace.title).toBeTruthy();
    });
  });

  test("homepage wheel routes exist", () => {
    homepageWheel.forEach((item) => {
      expect(item.id).toBeTruthy();
      expect(item.label).toBeTruthy();
      expect(item.route).toBeTruthy();
    });
  });
});
