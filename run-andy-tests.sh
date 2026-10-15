#!/bin/bash

echo ""
echo "=================================="
echo "Running Andy Test Suite"
echo "=================================="
echo ""

node --no-warnings app/lib/andy/performanceScoring.test.js

if [ $? -ne 0 ]; then
  exit 1
fi

node --no-warnings app/lib/andy/performanceScoring.edge.test.js

if [ $? -ne 0 ]; then
  exit 1
fi

echo ""
echo "✅ ALL ANDY TESTS PASSED"
echo ""
