#!/bin/bash

# Gagellan Website - Setup Script
# This script sets up the development environment

echo "🚀 Setting up Gagellan Website..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please update .env with your actual values"
fi

echo "✅ Setup complete!"
echo ""
echo "🎯 Next steps:"
echo "   1. Update .env with your configuration"
echo "   2. Run 'npm start' to start development server"
echo "   3. Open http://localhost:3000 in your browser"
echo ""
echo "📚 For more info, see GETTING_STARTED.md"
