import AnalyticsEngine from "./analyticsEngine.js";
import { buildVisibilityStage } from "./visibilityStage.js";

function assertTrue(value, message) {
  if (!value) {
    console.error(`FAIL: ${message}`);
    process.exit(1);
  }

  console.log(`PASS: ${message}`);
}

console.log("");
console.log("==================================");
console.log("Analytics Engine Wiring Test");
console.log("==================================");
console.log("");

const metrics = {
  views: 247,
  saves: 36,
  enquiries: 14,
  viewingRequests: 5,
  completedViewings: 2,
  offers: 1
};

const dashboard =
  AnalyticsEngine.buildDashboard(metrics);

assertTrue(
  dashboard !== null,
  "Dashboard generated"
);

assertTrue(
  dashboard.performance !== undefined,
  "Performance section generated"
);

assertTrue(
  dashboard.performance.totalScore !== undefined,
  "Seller performance score generated"
);

assertTrue(
  dashboard.recommendation !== undefined,
  "Recommendation generated"
);

console.log("");
console.log("Dashboard Output:");
console.log(
  JSON.stringify(
    dashboard,
    null,
    2
  )
);

const visibilityStage =
  buildVisibilityStage(metrics);

assertTrue(
  visibilityStage !== null,
  "Visibility stage generated"
);

assertTrue(
  visibilityStage.sellerPerformanceScore !== undefined,
  "Seller score wired into stage"
);

assertTrue(
  visibilityStage.visibilityScore !== undefined,
  "Visibility score wired"
);

assertTrue(
  visibilityStage.interestScore !== undefined,
  "Interest score wired"
);

assertTrue(
  visibilityStage.conversionScore !== undefined,
  "Conversion score wired"
);

assertTrue(
  visibilityStage.commercialScore !== undefined,
  "Commercial score wired"
);

console.log("");
console.log("Visibility Stage Output:");
console.log(
  JSON.stringify(
    visibilityStage,
    null,
    2
  )
);

console.log("");
console.log(
  "✅ ANALYTICS ENGINE WIRING TEST PASSED"
);
console.log("");
