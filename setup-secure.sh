#!/bin/bash
# =============================================================================
# SECURE OPENCLAW SETUP SCRIPT
# Run this to harden your OpenClaw personal assistant installation
# =============================================================================

set -euo pipefail

echo "🔒 OpenClaw Security Hardening Script"
echo "======================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if running as root (not recommended)
if [[ $EUID -eq 0 ]]; then
   echo -e "${RED}⚠️  Warning: Running as root is not recommended for security${NC}"
   read -p "Continue anyway? (y/N) " -n 1 -r
   echo
   if [[ ! $REPLY =~ ^[Yy]$ ]]; then
       exit 1
   fi
fi

# Create secure directories
echo "📁 Creating secure directories..."
mkdir -p ~/.openclaw/{logs,backups,secure}
chmod 700 ~/.openclaw
chmod 700 ~/.openclaw/logs
chmod 700 ~/.openclaw/backups
chmod 700 ~/.openclaw/secure

# Generate secure tokens
echo "🔑 Generating secure tokens..."
if command -v openssl &> /dev/null; then
    GATEWAY_TOKEN=$(openssl rand -hex 64)
    echo -e "${GREEN}✓ Gateway token generated${NC}"
else
    echo -e "${YELLOW}⚠️  OpenSSL not found. Please install OpenSSL to generate secure tokens.${NC}"
    GATEWAY_TOKEN="CHANGE_ME_TO_A_SECURE_RANDOM_STRING_64_CHARS_MIN"
fi

# Create .env file
echo "📝 Creating secure .env file..."
if [[ ! -f ~/.openclaw/.env ]]; then
    cat > ~/.openclaw/.env << EOF
# OpenClaw Secure Configuration
# Generated: $(date -u +"%Y-%m-%dT%H:%M:%SZ")

OPENCLAW_GATEWAY_TOKEN=${GATEWAY_TOKEN}
OPENCLAW_STATE_DIR=~/.openclaw
OPENCLAW_CONFIG_PATH=~/.openclaw/openclaw.json
OPENCLAW_HOME=~
OPENCLAW_LOAD_SHELL_ENV=1
OPENCLAW_DISABLE_TELEMETRY=1
OPENCLAW_LOG_LEVEL=info
EOF
    chmod 600 ~/.openclaw/.env
    echo -e "${GREEN}✓ Secure .env created at ~/.openclaw/.env${NC}"
else
    echo -e "${YELLOW}⚠️  .env already exists. Skipping creation.${NC}"
fi

# Copy secure config
echo "⚙️  Setting up secure configuration..."
if [[ -f openclaw.secure.json ]]; then
    cp openclaw.secure.json ~/.openclaw/openclaw.json
    chmod 600 ~/.openclaw/openclaw.json
    echo -e "${GREEN}✓ Secure configuration installed${NC}"
fi

# Create audit log
echo "📋 Initializing audit log..."
touch ~/.openclaw/logs/audit.log
chmod 600 ~/.openclaw/logs/audit.log

# Security checklist
echo ""
echo "🔐 Security Checklist"
echo "===================="
echo ""
echo "Before starting OpenClaw, complete these steps:"
echo ""
echo "1. Set your AI provider API key:"
echo "   export ANTHROPIC_API_KEY='your-key-here'"
echo "   # OR add to ~/.openclaw/.env"
echo ""
echo "2. Review the secure configuration:"
echo "   cat ~/.openclaw/openclaw.json"
echo ""
echo "3. Verify file permissions:"
echo "   ls -la ~/.openclaw/"
echo ""
echo "4. Start the gateway:"
echo "   openclaw gateway --verbose"
echo ""
echo "5. Test your assistant:"
echo "   openclaw agent --message 'Hello, secure assistant!'"
echo ""
echo -e "${GREEN}✅ Security hardening complete!${NC}"
echo ""
echo "⚠️  IMPORTANT: Keep your ~/.openclaw directory secure!"
echo "   Never share your .env file or API keys."
echo ""
