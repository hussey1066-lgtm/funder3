#!/bin/bash

# correct compliance imports
sed -i 's|../../../components/card|../../components/card|g' app/admin/compliance/page.tsx
sed -i 's|../../../components/grid|../../components/grid|g' app/admin/compliance/page.tsx
sed -i 's|../../../components/button|../../components/button|g' app/admin/compliance/page.tsx
sed -i 's|../../../components/dashboardlayout|../../components/dashboardlayout|g' app/admin/compliance/page.tsx
sed -i 's|../../../components/container|../../components/container|g' app/admin/compliance/page.tsx
sed -i 's|../../../components/section|../../components/section|g' app/admin/compliance/page.tsx
