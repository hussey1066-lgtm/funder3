#!/bin/bash

BASE="/var/www/funder/frontend/app/(public)"

find "$BASE" -type f -name "page.tsx" | while read -r page; do

  # If the file uses hooks, it must be a client component
  if grep -qE "useState|useEffect|useRef|useCallback|useMemo" "$page"; then
    if ! grep -q '^"use client";' "$page"; then
      sed -i '1i"use client";' "$page"
      echo "Client page fixed: $page"
    fi
    continue
  fi

  # Otherwise ensure it is NOT a client component
  sed -i '1{/^"use client";/d}' "$page"
  sed -i '1{/'"'"'use client'"'"';/d}' "$page"

  echo "Server page fixed: $page"
done

echo "All public pages processed."
