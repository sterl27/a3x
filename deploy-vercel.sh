#!/bin/bash
# ========================================
# Musaix Multi-Model - Vercel MCP Deployment
# ========================================

set -e  # Exit on error

PROJECT_DIR="/home/claude/musaix-multimodel"
TEAM_ID="team_8OJhl4LVU7HF3J5lv9B0cKeL"

echo "🚀 Deploying Musaix Multi-Model to Vercel using MCP configuration..."
echo ""

cd "$PROJECT_DIR"

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Check for environment variables
if [ ! -f ".env.local" ]; then
    echo "⚠️  WARNING: .env.local not found!"
    echo ""
    echo "Please create .env.local with your API keys:"
    echo "----------------------------------------"
    echo "ANTHROPIC_API_KEY=sk-ant-..."
    echo "OPENAI_API_KEY=sk-..."
    echo "GOOGLE_GENERATIVE_AI_API_KEY=..."
    echo "----------------------------------------"
    echo ""
    echo "Get your keys from:"
    echo "  • Anthropic: https://console.anthropic.com/settings/keys"
    echo "  • OpenAI: https://platform.openai.com/api-keys"
    echo "  • Google: https://makersuite.google.com/app/apikey"
    echo ""
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Build the project locally to verify it works
echo "🔨 Building project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
else
    echo "❌ Build failed. Please fix errors before deploying."
    exit 1
fi

echo ""
echo "📋 Deployment Information:"
echo "  Team ID: $TEAM_ID"
echo "  Team: sterl27's projects"
echo ""

# Deploy to Vercel
echo "🚀 Deploying to Vercel production..."
echo ""

# Check if Vercel token is available
if [ -z "$VERCEL_TOKEN" ]; then
    echo "⚠️  No VERCEL_TOKEN found in environment."
    echo ""
    echo "To deploy, you have 3 options:"
    echo ""
    echo "Option 1 - Manual CLI Deploy (Interactive):"
    echo "  vercel login"
    echo "  vercel --prod"
    echo ""
    echo "Option 2 - Token-based Deploy:"
    echo "  export VERCEL_TOKEN=your-token"
    echo "  vercel --prod --token=\$VERCEL_TOKEN"
    echo ""
    echo "Option 3 - Git Integration:"
    echo "  git init"
    echo "  git add ."
    echo "  git commit -m 'Deploy musaix'"
    echo "  git remote add origin YOUR_REPO_URL"
    echo "  git push origin main"
    echo "  # Then connect repo in Vercel dashboard"
    echo ""
    echo "Get Vercel token from: https://vercel.com/account/tokens"
    exit 1
else
    npx vercel deploy --prod --token="$VERCEL_TOKEN" --scope="$TEAM_ID" --yes
fi

echo ""
echo "✅ Deployment initiated!"
echo ""
echo "⚙️  Next steps:"
echo "1. Add environment variables in Vercel dashboard:"
echo "   https://vercel.com/sterl27s-projects → Project → Settings → Environment Variables"
echo ""
echo "2. Add these variables:"
echo "   - ANTHROPIC_API_KEY"
echo "   - OPENAI_API_KEY"
echo "   - GOOGLE_GENERATIVE_AI_API_KEY"
echo ""
echo "3. Trigger redeploy after adding variables"
echo ""
echo "📚 Check deployment status:"
echo "   https://vercel.com/sterl27s-projects"
