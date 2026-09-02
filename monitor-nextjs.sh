#!/bin/bash

echo "Monitoring Next.js logs and process status. Press Ctrl+C to stop."

# Tail the Next.js log file in the background
tail -f nextjs.log &

# Store the tail process ID
TAIL_PID=$!

# Loop to check if Next.js process is running every 5 seconds
while true; do
  if pgrep -f "npm run start" > /dev/null; then
    echo "$(date): Next.js process is running."
  else
    echo "$(date): Next.js process NOT found!"
  fi
  sleep 5
done

# Kill the tail process when script exits
trap "kill $TAIL_PID" EXIT
