#!/bin/bash

echo "
1. Listing files in app directory (excluding node_modules and build folders):"
find app -type f ! -path "*/node_modules/*" ! -path "*/.next/*" ! -path "*/dist/*" ! -path "*/build/*"

echo "
2. Checking if app/page.tsx exists and its details:"
ls -l app/page.tsx 2>/dev/null || echo "app/page.tsx not found"

echo "
3. Searching for 'full-page' import or usage in app/page.tsx:"
grep -r "full-page" app/page.tsx 2>/dev/null || echo "No references to full-page in app/page.tsx"

echo "
4. Checking for redirects or rewrites in next.config.js:"
grep -A 10 "redirects" next.config.js 2>/dev/null || echo "No redirects found"
grep -A 10 "rewrites" next.config.js 2>/dev/null || echo "No rewrites found"

echo "
5. Checking if full-page.tsx is named or symlinked as app/page.tsx:"
ls -l app | grep page.tsx || echo "No page.tsx symlinks or duplicates found"

echo "
6. Searching middleware.ts for references to full-page:"
grep -r "full-page" middleware.ts 2>/dev/null || echo "No references to full-page in middleware.ts"

echo "
7. Searching for full-page.tsx inside pages directory:"
find pages -name "full-page.tsx" 2>/dev/null || echo "No full-page.tsx found in pages directory"

echo "
8. Please check your deployment configuration manually for any custom routing or default page settings."

echo "
9. Printing contents of proxy.ts:"
cat proxy.ts 2>/dev/null || echo "proxy.ts not found"

echo "
10. Searching proxy.ts for routing keywords (full-page, route, redirect, rewrite):"
grep -iE "full-page|route|redirect|rewrite" proxy.ts 2>/dev/null || echo "No routing keywords found in proxy.ts"
