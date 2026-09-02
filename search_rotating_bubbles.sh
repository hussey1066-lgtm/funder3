#!/bin/bash

# Keywords to search for
keywords=("rotating bubbles" "orbit radius" "bubbles orbit" "orbit radius options")

# Loop through keywords and grep recursively with case-insensitive match
for kw in "${keywords[@]}"; do
  echo -e "\nSearching for keyword: $kw"
  grep -ri --exclude-dir={node_modules,.next,dist,build} "$kw" . || echo "No matches for '$kw'"
done
