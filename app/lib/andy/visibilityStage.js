import AnalyticsEngine from "./analyticsEngine.js";

export function buildVisibilityStage(
  metrics = {}
) {
  const dashboard =
    AnalyticsEngine.buildDashboard(
      metrics
    );

  return {
    stage: "visibilityScore",

    listingQualityScore:
      dashboard.performance
        .listingQuality,

    visibilityScore:
      dashboard.performance
        .visibility,

    interestScore:
      dashboard.performance
        .interest,

    conversionScore:
      dashboard.performance
        .conversion,

    commercialScore:
      dashboard.performance
        .commercial,

    sellerPerformanceScore:
      dashboard.performance
        .totalScore,

    recommendation:
      dashboard.recommendation
  };
}
