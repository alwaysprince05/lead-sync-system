#!/bin/bash

# Lead Sync + Notes System - Automated Setup Script
# This script automates the entire setup process

set -e  # Exit on error

echo "=================================================="
echo "  Lead Sync + Notes System - Automated Setup"
echo "=================================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}Error: Node.js is not installed${NC}"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✓ Node.js detected:${NC} $(node --version)"
echo -e "${GREEN}✓ npm detected:${NC} $(npm --version)"
echo ""

# Function to check if a command succeeded
check_success() {
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ $1${NC}"
    else
        echo -e "${RED}✗ $1 failed${NC}"
        exit 1
    fi
}

# Backend Setup
echo "📦 Setting up Backend..."
echo "----------------------------------------"
cd backend

if [ ! -f "package.json" ]; then
    echo -e "${RED}Error: backend/package.json not found${NC}"
    exit 1
fi

echo "Installing backend dependencies..."
npm install
check_success "Backend dependencies installed"

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    check_success ".env file created"
    
    echo ""
    echo -e "${YELLOW}⚠️  IMPORTANT: Configure your .env file${NC}"
    echo "Edit backend/.env and add your Anthropic API key:"
    echo "  ANTHROPIC_API_KEY=your_key_here"
    echo ""
    echo "Get your API key from: https://console.anthropic.com/"
    echo ""
else
    echo -e "${GREEN}✓ .env file already exists${NC}"
fi

cd ..

# Frontend Setup
echo ""
echo "📦 Setting up Frontend..."
echo "----------------------------------------"
cd frontend

if [ ! -f "package.json" ]; then
    echo -e "${RED}Error: frontend/package.json not found${NC}"
    exit 1
fi

echo "Installing frontend dependencies..."
npm install
check_success "Frontend dependencies installed"

cd ..

# Success message
echo ""
echo "=================================================="
echo -e "${GREEN}✓ Setup Complete!${NC}"
echo "=================================================="
echo ""
echo "📝 Next Steps:"
echo ""
echo "1. Configure your API key:"
echo "   Edit: backend/.env"
echo "   Set: ANTHROPIC_API_KEY=your_key_here"
echo ""
echo "2. Start the backend server:"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "3. In a new terminal, start the frontend:"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "4. Open your browser:"
echo "   http://localhost:3000"
echo ""
echo "📚 Documentation:"
echo "   - README.md - Full documentation"
echo "   - SETUP.md - Setup guide"
echo "   - DEVELOPER_GUIDE.md - Development guide"
echo ""
echo "Happy coding! 🚀"
