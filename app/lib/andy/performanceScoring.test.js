import PerformanceScoring from "./performanceScoring.js";

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    console.error(
      `FAIL: ${message}\nExpected: ${expected}\nActual: ${actual}`
    );
    process.exit(1);
  }

  console.log(`PASS: ${message}`);
}

function assertTrue(value, message) {
  if (!value) {
    console.error(`FAIL: ${message}`);
    process.exit(1);
  }

  console.log(`PASS: ${message}`);
}

console.log("");
console.log("==================================");
console.log("Andy Performance Scoring Tests");
console.log("==================================");
console.log("");

//
// Listing Quality
//

assertEqual(
  PerformanceScoring.calculateListingQuality({
    descriptionComplete: true,
    imageCount: 12,
    featuresComplete: true,
    locationComplete: true,
    marketingProfileComplete: true
  }),
  20,
  "Maximum listing quality score"
);

//
// Visibility
//

assertEqual(
  PerformanceScoring.calculateVisibility(
    500,
    5000
  ),
  20,
  "Maximum visibility score"
);

//
// Commercial
//

assertEqual(
  PerformanceScoring.calculateCommercial(
    5,
    true
  ),
  20,
  "Commercial score capped at 20"
);

//
// Full Score Calculation
//

const strongProperty =
  PerformanceScoring.calculateVisibilityScore({
    descriptionComplete: true,
    imageCount: 15,
    featuresComplete: true,
    locationComplete: true,
    marketingProfileComplete: true,

    views: 500,
    impressions: 10000,

    saves: 50,
    enquiries: 20,

    viewingRequests: 10,
    completedViewings: 5,

    offers: 2,
    saleAgreed: true
  });

assertTrue(
  strongProperty.score >= 80,
  "Strong property produces high score"
);

console.log(
  "Strong Property Score:",
  strongProperty.score
);

//
// Low Visibility Scenario
//

const weakProperty =
  PerformanceScoring.calculateVisibilityScore({
    descriptionComplete: true,
    imageCount: 3,

    views: 20,
    impressions: 100,

    saves: 0,
    enquiries: 0,

    viewingRequests: 0,
    completedViewings: 0,

    offers: 0,
    saleAgreed: false
  });

assertTrue(
  weakProperty.score < 50,
  "Weak property produces low score"
);

console.log(
  "Weak Property Score:",
  weakProperty.score
);

//
// Recommendation Tests
//

const visibilityRecommendation =
  PerformanceScoring.generateRecommendation({
    views: 20,
    completedViewings: 0,
    offers: 0
  });

assertEqual(
  visibilityRecommendation.category,
  "visibility",
  "Low visibility recommendation"
);

const conversionRecommendation =
  PerformanceScoring.generateRecommendation({
    views: 300,
    completedViewings: 1,
    offers: 0
  });

assertEqual(
  conversionRecommendation.category,
  "conversion",
  "Conversion recommendation"
);

const pricingRecommendation =
  PerformanceScoring.generateRecommendation({
    views: 400,
    completedViewings: 8,
    offers: 0
  });

assertEqual(
  pricingRecommendation.category,
  "pricing",
  "Pricing recommendation"
);

const healthyRecommendation =
  PerformanceScoring.generateRecommendation({
    views: 150,
    completedViewings: 3,
    offers: 1
  });

assertEqual(
  healthyRecommendation.category,
  "healthy",
  "Healthy recommendation"
);

console.log("");
console.log(
  "✅ ALL PERFORMANCE SCORING TESTS PASSED"
);
console.log("");
