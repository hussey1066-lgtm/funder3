#!/bin/bash

BASE="/var/www/funder/frontend/app/data/andy"

mkdir -p "$BASE"

echo "Creating Andy template files..."

cat > "$BASE/buyerTemplates.json" <<'EOF'
{
  "journey": "buyer",
  "version": "1.0"
}
EOF

cat > "$BASE/sellerTemplates.json" <<'EOF'
{
  "journey": "seller",
  "version": "1.0"
}
EOF

cat > "$BASE/offerTemplates.json" <<'EOF'
{
  "journey": "offers",
  "version": "1.0"
}
EOF

cat > "$BASE/progressionTemplates.json" <<'EOF'
{
  "journey": "progression",
  "version": "1.0"
}
EOF

cat > "$BASE/propertyMarketingTemplates.json" <<'EOF'
{
  "journey": "propertyMarketing",
  "version": "1.0"
}
EOF

echo ""
echo "Andy template structure created:"
echo ""

ls -la "$BASE"

echo ""
echo "Complete"
