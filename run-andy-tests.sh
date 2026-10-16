#!/bin/bash

echo ""
echo "=================================="
echo "ANDY TEST SUITE"
echo "=================================="
echo ""

echo "1. Syntax Checks"
echo "----------------------------------"

node --check app/lib/andy/performanceScoring.js || exit 1
node --check app/lib/andy/performanceScoring.test.js || exit 1
node --check app/lib/andy/performanceScoring.edge.test.js || exit 1

echo "✅ Syntax checks passed"
echo ""

echo "2. Core Scoring Tests"
echo "----------------------------------"

node --no-warnings app/lib/andy/performanceScoring.test.js

if [ $? -ne 0 ]; then
  echo ""
  echo "❌ Core scoring tests failed"
  exit 1
fi

echo ""
echo "✅ Core scoring tests passed"
echo ""

echo "3. Edge Case Tests"
echo "----------------------------------"

node --no-warnings app/lib/andy/performanceScoring.edge.test.js

if [ $? -ne 0 ]; then
  echo ""
  echo "❌ Edge case tests failed"
  exit 1
fi

echo ""
echo "✅ Edge case tests passed"
echo "4. Analytics Wiring Tests"
echo "----------------------------------"

node --no-warnings app/lib/andy/analyticsEngine.test.js

if [ $? -ne 0 ]; then
  echo ""
  echo "❌ Analytics wiring tests failed"
  exit 1
fi

echo ""
echo "✅ Analytics wiring tests passed"
echo ""echo ""

echo "=================================="
echo "✅ ALL ANDY TESTS PASSED"
echo "=================================="
echo ""
