#!/bin/bash
while true; do
  cd /home/z/my-project
  npx next dev -p 3000 -H 0.0.0.0
  echo "Server died, restarting in 3 seconds..." >> /tmp/next-restart.log
  sleep 3
done
