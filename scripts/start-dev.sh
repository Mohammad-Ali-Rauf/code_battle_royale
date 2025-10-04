#!/bin/bash

set -e  # Exit on any error

echo "🚀 Starting Code Battle Royale Development Environment..."
echo "=========================================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if web client directory exists
check_web_client() {
    if [ ! -d "clients/web" ]; then
        print_error "Web client directory not found: clients/web"
        print_status "Make sure you're in the project root directory"
        exit 1
    fi
    print_success "Web client directory exists"
}

# Start web client in background
start_web_client() {
    print_status "Starting Next.js web client..."
    
    # Check if node_modules exists, if not install dependencies
    if [ ! -d "clients/web/node_modules" ]; then
        print_status "Installing web client dependencies..."
        cd clients/web && npm install && cd ../..
    fi
    
    # Start Next.js in background
    cd clients/web
    npm run dev &
    WEB_CLIENT_PID=$!
    cd ../..
    
    print_success "Web client starting (PID: $WEB_CLIENT_PID)"
}

# Check if docker is installed
check_docker() {
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed or not in PATH"
        print_status "Please install Docker from: https://docs.docker.com/get-docker/"
        exit 1
    fi
    print_success "Docker is installed"
}

# Check if docker-compose is available
check_docker_compose() {
    if docker compose version &> /dev/null; then
        print_success "Docker Compose (v2) is available"
        COMPOSE_CMD="docker compose"
    elif command -v docker-compose &> /dev/null; then
        print_success "Docker Compose (v1) is available"
        COMPOSE_CMD="docker-compose"
    else
        print_error "Docker Compose is not available"
        print_status "Please install Docker Compose from: https://docs.docker.com/compose/install/"
        exit 1
    fi
}

# Check if ports are available
check_ports() {
    local ports=(3000 3001 3002 27017 6379)
    local busy_ports=()
    
    print_status "Checking port availability..."
    
    for port in "${ports[@]}"; do
        if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
            busy_ports+=($port)
            print_warning "Port $port is busy"
        else
            print_success "Port $port is available"
        fi
    done
    
    if [ ${#busy_ports[@]} -gt 0 ]; then
        echo
        print_warning "Some ports are busy. You may need to stop other services."
        echo
    fi
}

# Build and start services
start_services() {
    print_status "Building and starting Docker services..."
    
    if $COMPOSE_CMD up --build -d; then
        print_success "Docker services started successfully!"
    else
        print_error "Failed to start Docker services"
        exit 1
    fi
}

# Wait for services to be healthy
wait_for_services() {
    print_status "Waiting for services to be ready..."
    
    local services=("mongodb" "redis" "api" "code-runner")
    local timeout=60
    local count=0
    
    for service in "${services[@]}"; do
        print_status "Checking $service..."
        count=0
        while [ $count -lt $timeout ]; do
            if $COMPOSE_CMD ps $service | grep -q "Up"; then
                print_success "$service is running"
                break
            fi
            sleep 2
            ((count+=2))
        done
        
        if [ $count -ge $timeout ]; then
            print_warning "$service is taking longer than expected to start"
        fi
    done
}

# Wait for web client to be ready
wait_for_web_client() {
    print_status "Waiting for web client to be ready..."
    local timeout=30
    local count=0
    
    while [ $count -lt $timeout ]; do
        if curl -f http://localhost:3000 > /dev/null 2>&1; then
            print_success "Web client is ready!"
            return 0
        fi
        sleep 2
        ((count+=2))
    done
    
    print_warning "Web client is taking longer than expected to start"
    return 1
}

# Get actual running ports from docker
get_actual_ports() {
    local api_port=$(docker port code_battle_royale-api-1 2>/dev/null | cut -d: -f2 | head -1 || echo "3001")
    local runner_port=$(docker port code_battle_royale-code-runner-1 2>/dev/null | cut -d: -f2 | head -1 || echo "3002")
    local mongo_port=$(docker port code_battle_royale-mongodb-1 2>/dev/null | cut -d: -f2 | head -1 || echo "27017")
    local redis_port=$(docker port code_battle_royale-redis-1 2>/dev/null | cut -d: -f2 | head -1 || echo "6379")
    
    echo "$api_port $runner_port $mongo_port $redis_port"
}

# Show service status with ACTUAL ports
show_status() {
    # Get actual running ports
    local ports=($(get_actual_ports))
    local api_port=${ports[0]:-3001}
    local runner_port=${ports[1]:-3002}
    local mongo_port=${ports[2]:-27017}
    local redis_port=${ports[3]:-6379}
    
    echo
    echo "=========================================================="
    print_success "🎉 ALL SERVICES ARE RUNNING!"
    echo "=========================================================="
    echo -e "${GREEN}🌐 Web Client${NC}    : http://localhost:3000"
    echo -e "${BLUE}🔌 API Server${NC}    : http://localhost:$api_port"
    echo -e "${YELLOW}🏃 Code Runner${NC}  : http://localhost:$runner_port" 
    echo -e "${BLUE}🗄️  MongoDB${NC}      : localhost:$mongo_port"
    echo -e "${RED}🔴 Redis${NC}         : localhost:$redis_port"
    echo "=========================================================="
    echo
}

# Show management commands
show_management_commands() {
    echo
    echo "Management Commands:"
    echo -e "  ${YELLOW}View Docker logs${NC}   : $COMPOSE_CMD logs -f"
    echo -e "  ${YELLOW}Stop all services${NC}  : ./scripts/stop-dev.sh"
    echo -e "  ${YELLOW}Restart services${NC}   : $COMPOSE_CMD restart"
    echo -e "  ${YELLOW}View status${NC}        : $COMPOSE_CMD ps"
    echo
}

# Cleanup function
cleanup() {
    echo
    print_status "Shutting down..."
    if [ ! -z "$WEB_CLIENT_PID" ]; then
        print_status "Stopping web client (PID: $WEB_CLIENT_PID)"
        kill $WEB_CLIENT_PID 2>/dev/null || true
    fi
}

# Set trap to cleanup on exit
trap cleanup EXIT

# Main execution
main() {
    echo "🔍 Performing pre-flight checks..."
    check_web_client
    check_docker
    check_docker_compose
    check_ports
    
    # Clean up any existing containers first
    print_status "Cleaning up any existing containers..."
    $COMPOSE_CMD down 2>/dev/null || true
    
    echo
    echo "🛠️  Starting all services..."
    
    # Start web client first (it takes longest)
    start_web_client
    
    # Then start Docker services
    start_services
    wait_for_services
    
    # Wait for web client to be ready
    wait_for_web_client
    
    show_status
    show_management_commands
    
    echo
    print_success "Development environment is ready! Happy coding! 🎉"
    echo
    print_status "Press Ctrl+C to stop all services"
    
    # Wait indefinitely, cleanup will handle shutdown
    wait
}

# Run main function
main