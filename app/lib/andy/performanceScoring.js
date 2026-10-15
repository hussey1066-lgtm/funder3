export class PerformanceScoring {
  static calculateVisibilityScore(metrics = {}) {
    const views = metrics.views || 0;
    const impressions = metrics.impressions || 0;
    const saves = metrics.saves || 0;
    const enquiries = metrics.enquiries || 0;
    const viewingRequests = metrics.viewingRequests || 0;
    const completedViewings = metrics.completedViewings || 0;
    const offers = metrics.offers || 0;
    const saleAgreed = metrics.saleAgreed || false;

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
      visibility,
      buyerInterest,
      conversion,
      commercial,

      score: Math.min(
        100,
        Math.round(total)
      )
    };
  }

  static calculateListingQuality(
    metrics
  ) {
    let score = 0;

    if (metrics.descriptionComplete)
      score += 4;

    if (metrics.imageCount >= 10)
      score += 4;
    else if (metrics.imageCount >= 5)
      score += 2;

    if (metrics.featuresComplete)
      score += 4;

    if (metrics.locationComplete)
      score += 4;

    if (metrics.marketingProfileComplete)
      score += 4;

    return Math.min(20, score);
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

    return Math.min(20, score);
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

    return Math.min(20, score);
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

    return Math.min(20, score);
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

    return Math.min(20, score);
  }

  static generateRecommendation(
    metrics = {}
  ) {
    const views =
      metrics.views || 0;

    const viewings =
      metrics.completedViewings || 0;

    const offers =
      metrics.offers || 0;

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
