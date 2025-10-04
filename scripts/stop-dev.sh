#!/bin/bash

echo "🛑 Stopping Code Battle Royale Development Environment..."
echo "=========================================================="

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}[INFO]${NC} Stopping Docker services..."
docker compose down

echo -e "${BLUE}[INFO]${NC} Stopping web client processes..."
pkill -f "next dev" || true

# Find and kill any Node processes running on port 3000
if lsof -ti:3000 > /dev/null 2>&1; then
    echo -e "${BLUE}[INFO]${NC} Killing processes on port 3000..."
    kill -9 $(lsof -ti:3000) 2>/dev/null || true
fi

echo -e "${GREEN}[SUCCESS]${NC} All services stopped!"