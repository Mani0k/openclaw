# 🔒 Your Secure Personal Assistant

A high-security, locally-run AI personal assistant based on OpenClaw.

## 🚀 Quick Start

### Prerequisites
- **Node.js 24** (or 22.16+) - [Download here](https://nodejs.org/)
- **npm** or **pnpm** (pnpm recommended)
- **OpenSSL** (for generating secure tokens)

### Installation

1. **Install Node.js dependencies:**
```bash
npm install
# or
pnpm install
```

2. **Run the security setup script:**
```bash
# On macOS/Linux:
bash setup-secure.sh

# On Windows (Git Bash/WSL):
bash setup-secure.sh
```

3. **Set your AI API key:**
```bash
# Option 1: Environment variable
export ANTHROPIC_API_KEY="your-api-key-here"

# Option 2: Add to ~/.openclaw/.env file
```

4. **Start your secure assistant:**
```bash
openclaw onboard --install-daemon
openclaw gateway --verbose
```

## 🛡️ Security Features

Your personal assistant includes:

### ✅ Authentication & Access Control
- **Secure Gateway Token** - 128-character random token
- **Localhost-only binding** - No external network access
- **Rate limiting** - 60 requests/minute with burst protection
- **CORS disabled** - Prevents cross-origin attacks

### ✅ Data Protection
- **Encrypted memory** - AES-256-GCM encryption
- **Local-only storage** - No cloud sync
- **Audit logging** - All actions logged with 90-day retention
- **Sensitive data redaction** - API keys/tokens masked in logs

### ✅ Sandboxing
- **Sandbox mode enabled** - All code runs in isolated environment
- **File access restrictions** - Limited to specific directories
- **Shell command approval** - Requires explicit user approval
- **Network restrictions** - Blocks internal/private IP ranges

### ✅ Privacy
- **Telemetry disabled** - No analytics or tracking
- **Local mode** - Fully offline capable
- **No cloud dependencies** - Runs entirely on your device

## 📁 File Structure

```
openclaw/
├── .env.secure              # Secure environment template
├── openclaw.secure.json     # High-security configuration
├── setup-secure.sh          # Security hardening script
├── SECURE-README.md         # This file
└── src/                     # OpenClaw source code
```

## 🔧 Configuration

### Environment Variables

Key variables in `~/.openclaw/.env`:

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENCLAW_GATEWAY_TOKEN` | Secure access token | ✅ Yes |
| `ANTHROPIC_API_KEY` | Claude AI API key | ✅ Yes |
| `OPENAI_API_KEY` | OpenAI API key (alternative) | ⚪ Optional |
| `OPENCLAW_DISABLE_TELEMETRY` | Disable tracking | ✅ Set to 1 |

### Security Settings

Your `openclaw.secure.json` includes:

```json
{
  "security": {
    "promptInjectionDetection": true,
    "sandboxAllCode": true,
    "requireApproval": {
      "shellCommands": true,
      "fileDeletions": true,
      "networkRequests": true
    }
  },
  "privacy": {
    "localMode": true,
    "disableCloudSync": true
  }
}
```

## 🎯 Usage Examples

### Basic Commands

```bash
# Start the gateway
openclaw gateway --port 18789

# Send a message to your assistant
openclaw agent --message "What's on my schedule today?"

# Use thinking mode for complex tasks
openclaw agent --message "Analyze this code" --thinking high

# Check system status
openclaw doctor
```

### Secure File Operations

Your assistant can only access:
- `~/Documents/OpenClaw/`
- `~/Downloads/`
- `~/Desktop/`

Blocked paths include:
- `~/.ssh/`
- `~/.aws/`
- System directories (`/etc`, `/usr`, `C:/Windows`)

### Channel Integration (Optional)

To connect messaging platforms, add tokens to `.env`:

```bash
# Telegram
TELEGRAM_BOT_TOKEN=your-bot-token

# Discord
DISCORD_BOT_TOKEN=your-bot-token

# Slack
SLACK_BOT_TOKEN=xoxb-your-token
SLACK_APP_TOKEN=xapp-your-token
```

## 🔐 Security Best Practices

1. **Keep `.env` secure**
   - Never commit to git
   - Set file permissions to 600 (read/write owner only)
   - Store API keys in system keychain when possible

2. **Rotate API keys regularly**
   - Set calendar reminders every 90 days
   - Revoke old keys immediately if compromised

3. **Enable 2FA on all accounts**
   - Anthropic/OpenAI/Google accounts
   - Any connected services

4. **Monitor audit logs**
   ```bash
   tail -f ~/.openclaw/logs/audit.log
   ```

5. **Keep software updated**
   ```bash
   openclaw update
   openclaw doctor
   ```

## 🆘 Troubleshooting

### Gateway won't start
```bash
# Check if port is in use
lsof -i :18789

# Try different port
openclaw gateway --port 18790
```

### API key not working
```bash
# Verify environment variable
env | grep ANTHROPIC

# Check .env file exists
ls -la ~/.openclaw/.env
```

### Permission denied errors
```bash
# Fix permissions
chmod 700 ~/.openclaw
chmod 600 ~/.openclaw/.env
chmod 600 ~/.openclaw/openclaw.json
```

## 📚 Additional Resources

- [OpenClaw Documentation](https://docs.openclaw.ai)
- [Security Policy](https://github.com/openclaw/openclaw/blob/main/SECURITY.md)
- [Getting Started Guide](https://docs.openclaw.ai/start/getting-started)

## 🎨 Customization

Now tell me about yourself so I can customize this assistant for you:

1. **What do you do?** (Work/profession)
2. **What tasks do you want help with?** (Scheduling, coding, research, etc.)
3. **What integrations do you need?** (Calendar, email, specific apps)
4. **Any specific security concerns?**

I'll then customize the configuration and add specialized skills for your needs.

---

**⚠️ Remember: Your security is your responsibility. Never share API keys or your `.env` file!**
