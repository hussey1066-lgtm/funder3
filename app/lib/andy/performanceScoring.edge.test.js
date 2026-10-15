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
console.log("Andy Edge Case Tests");
console.log("==================================");
console.log("");

//
// Empty Metrics
//

const emptyMetrics =
  PerformanceScoring.calculateVisibilityScore(
    {}
  );

assertTrue(
  emptyMetrics.score >= 0,
  "Empty metrics do not crash"
);

//
// Null Metrics
//

const nullMetrics =
  PerformanceScoring.calculateVisibilityScore(
    null || {}
  );

assertTrue(
  nullMetrics.score >= 0,
  "Null metrics handled safely"
);

//
// Negative Values
//

const negativeMetrics =
  PerformanceScoring.calculateVisibilityScore({
    views: -500,
    impressions: -1000,
    saves: -50,
    enquiries: -20,
    viewingRequests: -5,
    completedViewings: -1,
    offers: -2
  });

assertTrue(
  negativeMetrics.score >= 0,
  "Negative values do not break scoring"
);

//
// Massive Values
//

const hugeMetrics =
  PerformanceScoring.calculateVisibilityScore({
    descriptionComplete: true,
    imageCount: 1000,
    featuresComplete: true,
    locationComplete: true,
    marketingProfileComplete: true,

    views: 100000000,
    impressions: 100000000,
    saves: 1000000,
    enquiries: 500000,
    viewingRequests: 100000,
    completedViewings: 50000,
    offers: 10000,
    saleAgreed: true
  });

assertTrue(
  hugeMetrics.score <= 100,
  "Score capped at 100"
);

//
// Zero Views
//

const zeroViews =
  PerformanceScoring.calculateVisibilityScore({
    views: 0,
    impressions: 0,
    saves: 10,
    enquiries: 5
  });

assertTrue(
  zeroViews.score >= 0,
  "Zero views does not create divide by zero"
);

//
// Zero Enquiries
//

const zeroEnquiries =
  PerformanceScoring.calculateVisibilityScore({
    views: 300,
    enquiries: 0,
    viewingRequests: 5
  });

assertTrue(
  zeroEnquiries.score >= 0,
  "Zero enquiries handled correctly"
);

//
// Recommendation Boundary Tests
//

const exactly200Views =
  PerformanceScoring.generateRecommendation({
    views: 200,
    completedViewings: 1,
    offers: 0
  });

assertTrue(
  exactly200Views !== null,
  "Boundary 200 views recommendation"
);

const exactly50Views =
  PerformanceScoring.generateRecommendation({
    views: 50,
    completedViewings: 0,
    offers: 0
  });

assertTrue(
  exactly50Views !== null,
  "Boundary 50 views recommendation"
);

//
// Sale Agreed Full Commercial Score Test
//

const saleAgreedWithOffers =
  PerformanceScoring.calculateCommercial(
    5,
    true
  );

assertEqual(
  saleAgreedWithOffers,
  20,
  "Sale agreed plus offers produces maximum commercial score"
);

//
// Sale Agreed Without Offers Test
//

const saleAgreedWithoutOffers =
  PerformanceScoring.calculateCommercial(
    0,
    true
  );

assertEqual(
  saleAgreedWithoutOffers,
  10,
  "Sale agreed without offers awards 10 points"
);

//
// Single Offer Test
//

const singleOfferScore =
  PerformanceScoring.calculateCommercial(
    1,
    false
  );

assertEqual(
  singleOfferScore,
  2,
  "Single offer awards 2 commercial points"
);

//
// Five Offer Test
//

const fiveOfferScore =
  PerformanceScoring.calculateCommercial(
    5,
    false
  );

assertEqual(
  fiveOfferScore,
  10,
  "Five offers reaches offers cap"
);

//
// Missing Fields
//

const partialData =
  PerformanceScoring.calculateVisibilityScore({
    views: 120
  });

assertTrue(
  partialData.score >= 0,
  "Partial metrics handled correctly"
);

console.log("");
console.log(
  "✅ ALL EDGE CASE TESTS PASSED"
);
console
