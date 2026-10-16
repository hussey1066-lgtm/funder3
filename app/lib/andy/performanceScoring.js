export class PerformanceScoring {
  static safeNumber(value) {
    if (
      value === null ||
      value === undefined ||
      Number.isNaN(value)
    ) {
      return 0;
    }

    return Math.max(0, value);
  }

  static calculateVisibilityScore(metrics = {}) {
    const views =
      this.safeNumber(metrics.views);

    const impressions =
      this.safeNumber(metrics.impressions);

    const saves =
      this.safeNumber(metrics.saves);

    const enquiries =
      this.safeNumber(metrics.enquiries);

    const viewingRequests =
      this.safeNumber(metrics.viewingRequests);

    const completedViewings =
      this.safeNumber(metrics.completedViewings);

    const offers =
      this.safeNumber(metrics.offers);

    const saleAgreed =
      metrics.saleAgreed || false;

    const listingQuality =
      this.calculateListingQuality(metrics);

    const visibility =
      this.calculateVisibility(
        views,
        impressions
      );

    const buyerInterest =
      this.calculateBuyerInterest(
        saves,
        enquiries,
        views
      );

    const conversion =
      this.calculateConversion(
        viewingRequests,
        completedViewings,
        views,
        enquiries
      );

    const commercial =
      this.calculateCommercial(
        offers,
        saleAgreed
      );

    const total =
      listingQuality +
      visibility +
      buyerInterest +
      conversion +
      commercial;

    return {
      listingQuality,
       Math.round(listingQuality),
      visibility,
      buyerInterest,
      conversion,
      commercial,

      score: Math.max(
        0,
        Math.min(
          100,
          Math.round(total)
        )
      )
    };
  }

  static calculateListingQuality(
    metrics = {}
  ) {
    let score = 0;

    const imageCount =
      this.safeNumber(metrics.imageCount);

    if (metrics.descriptionComplete)
      score += 4;

    if (imageCount >= 10)
      score += 4;
    else if (imageCount >= 5)
      score += 2;

    if (metrics.featuresComplete)
      score += 4;

    if (metrics.locationComplete)
      score += 4;

    if (metrics.marketingProfileComplete)
      score += 4;

    return Math.max(
      0,
      Math.min(20, score)
    );
  }

  static calculateVisibility(
    views,
    impressions
  ) {
    let score = 0;

    if (views >= 500) score += 12;
    else if (views >= 250) score += 10;
    else if (views >= 100) score += 8;
    else if (views >= 50) score += 5;

    if (impressions >= 5000)
      score += 8;
    else if (impressions >= 2500)
      score += 6;
    else if (impressions >= 1000)
      score += 4;

    return Math.max(
      0,
      Math.min(20, score)
    );
  }

  static calculateBuyerInterest(
    saves,
    enquiries,
    views
  ) {
    let score = 0;

    const saveRate =
      views > 0 ? saves / views : 0;

    const enquiryRate =
      views > 0
        ? enquiries / views
        : 0;

    score += Math.min(
      10,
      saveRate * 100
    );

    score += Math.min(
      10,
      enquiryRate * 250
    );

    return Math.max(
      0,
      Math.min(20, score)
    );
  }

  static calculateConversion(
    requests,
    viewings,
    views,
    enquiries
  ) {
    let score = 0;

    const viewingRate =
      views > 0
        ? viewings / views
        : 0;

    const requestRate =
      enquiries > 0
        ? requests / enquiries
        : 0;

    score += Math.min(
      10,
      viewingRate * 500
    );

    score += Math.min(
      10,
      requestRate * 20
    );

    return Math.max(
      0,
      Math.min(20, score)
    );
  }

  static calculateCommercial(
    offers,
    saleAgreed
  ) {
    let score = 0;

    score += Math.min(
      10,
      offers * 2
    );

    if (saleAgreed) {
      score += 10;
    }

    return Math.max(
      0,
      Math.min(20, score)
    );
  }

  static generateRecommendation(
    metrics = {}
  ) {
    const views =
      this.safeNumber(metrics.views);

    const viewings =
      this.safeNumber(
        metrics.completedViewings
      );

    const offers =
      this.safeNumber(metrics.offers);

    if (
      views > 200 &&
      viewings <= 1
    ) {
      return {
        category: "conversion",
        title:
          "Improve Viewing Conversion",
        message:
          "Your property is attracting attention but very few buyers are arranging viewings. Consider reviewing photographs, pricing or marketing content."
      };
    }

    if (
      views < 50 &&
      offers === 0
    ) {
      return {
        category: "visibility",
        title:
          "Increase Visibility",
        message:
          "Your listing visibility is currently low. Consider a featured placement or buyer alert campaign."
      };
    }

    if (
      viewings > 5 &&
      offers === 0
    ) {
      return {
        category: "pricing",
        title:
          "Review Asking Price",
        message:
          "Buyers are visiting the property but not making offers. Pricing may be affecting decision-making."
      };
    }

    return {
      category: "healthy",
      title:
        "Performance Looks Good",
      message:
        "Your property is performing within expected ranges."
    };
  }
}

export default PerformanceScoring;
