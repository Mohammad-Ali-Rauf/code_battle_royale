#!/bin/bash

set -e

echo "🧹 Cleaning up port conflicts..."
echo "=========================================================="

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Function to kill processes on specific ports
clean_port() {
    local port=$1
    local pids=$(lsof -ti:$port 2>/dev/null || echo "")
    
    if [ ! -z "$pids" ]; then
        echo -e "${YELLOW}Stopping processes on port $port...${NC}"
        kill -9 $pids 2>/dev/null || true
        sleep 1
    fi
}

# Clean the ports we need
clean_port 3001
clean_port 3002  
clean_port 27017
clean_port 6379

echo -e "${GREEN}✅ Ports cleaned up!${NC}"
echo

# Now start the development environment
./scripts/start-dev.sh