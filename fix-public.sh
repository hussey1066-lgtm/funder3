#!/bin/bash

BASE="/var/www/funder/frontend/app/(public)"

# Find every page.tsx inside (public) and platform
find "$BASE" -type f -name "page.tsx" | while read -r page; do
  # Remove "use client" ONLY if it's the first line
  sed -i '1{/^"use client";/d}' "$page"
  sed -i "1{'use client';/d}" "$page"

  echo "Fixed: $page"
done

echo "All public pages processed."
