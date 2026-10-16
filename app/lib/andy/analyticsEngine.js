import PerformanceScoring from "./performanceScoring.js";

export class AnalyticsEngine {
  static process(metrics = {}) {
    const scores =
      PerformanceScoring.calculateVisibilityScore(
        metrics
      );

    const recommendation =
      PerformanceScoring.generateRecommendation(
        metrics
      );

    return {
      listingQualityScore:
        scores.listingQuality,

      visibilityScore:
        scores.visibility,

      interestScore:
        scores.buyerInterest,

      conversionScore:
        scores.conversion,

      commercialScore:
        scores.commercial,

      sellerPerformanceScore:
        scores.score,

      recommendation
    };
  }

  static buildDashboard(metrics = {}) {
    const analytics =
      this.process(metrics);

    return {
      performance: {
        totalScore:
          analytics.sellerPerformanceScore,

        listingQuality:
          analytics.listingQualityScore,

        visibility:
          analytics.visibilityScore,

        interest:
          analytics.interestScore,

        conversion:
          analytics.conversionScore,

        commercial:
          analytics.commercialScore
      },

      funnel: {
        views:
          metrics.views || 0,

        saves:
          metrics.saves || 0,

        enquiries:
          metrics.enquiries || 0,

        viewingRequests:
          metrics.viewingRequests || 0,

        completedViewings:
          metrics.completedViewings || 0,

        offers:
          metrics.offers || 0
      },

      recommendation:
        analytics.recommendation
    };
  }
}

export default AnalyticsEngine;
