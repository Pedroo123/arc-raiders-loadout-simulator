#!/bin/bash

# ARC Loadout Simulator - Vercel Deployment Helper Script
# This script prepares your project for Vercel deployment

set -e  # Exit on error

echo "🚀 ARC Loadout Simulator - Vercel Deployment Helper"
echo "=================================================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📌 Initializing Git repository..."
    git init
    echo "✓ Git initialized"
    echo ""
fi

# Check if node_modules exist
if [ ! -d node_modules ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✓ Dependencies installed"
    echo ""
fi

# Build the project
echo "🔨 Building React app..."
npm run build
if [ $? -eq 0 ]; then
    echo "✓ Build successful"
else
    echo "✗ Build failed"
    exit 1
fi
echo ""

# Verify Vercel configuration files
echo "✅ Verifying Vercel setup files..."
files=("vercel.json" ".vercelignore" "api/items.js" "QUICK_DEPLOY.md")
all_exist=true
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✓ $file"
    else
        echo "  ✗ $file (MISSING)"
        all_exist=false
    fi
done
echo ""

if [ "$all_exist" = false ]; then
    echo "⚠️  Some deployment files are missing!"
    exit 1
fi

# Check Git status
echo "📊 Git Status:"
git_status=$(git status --porcelain)
if [ -z "$git_status" ]; then
    echo "  ✓ Working tree clean"
else
    echo "  ⚠️  Uncommitted changes detected:"
    echo "$git_status"
fi
echo ""

echo "=================================================="
echo "✨ All checks passed! Your project is ready."
echo ""
echo "📝 Next steps:"
echo ""
echo "1. If not on GitHub yet:"
echo "   - Create repo at https://github.com/new"
echo "   - Run: git remote add origin <your-repo-url>"
echo "   - Run: git add . && git commit -m 'Initial commit'"
echo "   - Run: git push -u origin main"
echo ""
echo "2. Deploy to Vercel:"
echo "   - Go to https://vercel.com/new"
echo "   - Import your GitHub repository"
echo "   - Click 'Deploy'"
echo ""
echo "3. Monitor deployment:"
echo "   - Check dashboard at https://vercel.com/dashboard"
echo "   - Your app will be live in ~2 minutes"
echo ""
echo "📚 For detailed instructions, read: QUICK_DEPLOY.md"
echo "=================================================="
