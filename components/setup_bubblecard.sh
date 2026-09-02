#!/bin/bash

# Create components directory if it doesn't exist
mkdir -p /var/www/funder/frontend/components

# Create or overwrite tailwind.config.js in project root
cat > /var/www/funder/frontend/tailwind.config.js << 'EOF'
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
    },
  },
  plugins: [],
};
EOF

# Create or overwrite BubbleCard.tsx in components directory
cat > /var/www/funder/frontend/components/BubbleCard.tsx << 'EOF'
import React from 'react';

interface BubbleCardProps {
  label: string;
  color: string;
}

const BubbleCard: React.FC<BubbleCardProps> = ({ label, color }) => {
  return (
    <div
      className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-semibold shadow-lg cursor-pointer select-none`}
      style={{ backgroundColor: color }}
    >
      {label}
    </div>
  );
};

export default BubbleCard;
EOF
