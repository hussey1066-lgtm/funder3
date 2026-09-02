#!/bin/bash

# Navigate to your app directory
cd /var/www/funder/frontend || exit

# Remove old build cache
rm -rf .next

# Install dependencies (optional, if needed)
npm install

# Build the Next.js app
npm run build

# Stop all running PM2 processes for this app
pm2 stop funder-frontend
pm2 delete funder-frontend

# Kill any process still using port 3000
PIDS=$(sudo lsof -t -i:3000)
if [ -n "$PIDS" ]; then
  echo "Killing processes on port 3000: $PIDS"
  sudo kill -9 $PIDS
fi

# Start the app with PM2
pm2 start npm --name "funder-frontend" -- start

# Reload NGINX to clear any stale config or cache
sudo nginx -s reload

echo "Deployment complete. Check PM2 logs with: pm2 logs funder-frontend"
