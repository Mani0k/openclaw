# 🤖 Mani's Personal Assistant - Setup Guide

Welcome, Mani! This is your personalized AI assistant built specifically for your Operations Manager role at Codingal.

## 🎯 What's Included

Your assistant comes with custom skills for:

| Skill | Purpose |
|-------|---------|
| **Timezone Converter** | Convert batch timings (IST ↔ International) |
| **Messaging Assistant** | Draft parent/student/team messages |
| **SOP Generator** | Create structured SOPs from rough ideas |
| **Report Formatter** | Generate daily/weekly operations reports |

## 🚀 Quick Start

### Step 1: Install Node.js
Download and install Node.js 24 from: https://nodejs.org/

### Step 2: Run Setup

**Windows:**
```cmd
setup-secure.bat
```

**macOS/Linux:**
```bash
bash setup-secure.sh
```

### Step 3: Configure Your API Key

1. Get your API key from: https://console.anthropic.com/
2. Add to `~/.openclaw/.env`:
```bash
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxx
```

### Step 4: Use Your Personalized Config

Copy the personalized config:
```bash
cp mani-config.json ~/.openclaw/openclaw.json
```

### Step 5: Start Your Assistant

```bash
# Start the gateway
openclaw gateway --verbose

# In another terminal, try these commands:
```

## 💬 How to Use Your Assistant

### 1. Timezone Conversions

**Ask your assistant:**
```
"Convert Batch 3 timing for a student in New York"
```

**Sample output:**
```
Batch 3: 9:00-10:30 AM IST
New York: 10:30 PM - 12:00 AM (previous day)
```

**Common use cases:**
- "Show all batch timings for Singapore timezone"
- "What batch should I recommend for a student in Dubai who prefers 6 PM?"
- "Convert 7:00 PM EST to IST"

### 2. Message Drafting

**Ask your assistant:**
```
"Draft a batch change message for parent of John Doe. Moving from Batch 3 to Batch 5. Reason: schedule conflict."
```

**Sample output:**
```
Dear Parent,

We need to update John Doe's batch schedule:

Current: Batch 3 (9:00-10:30 AM IST)
New: Batch 5 (12:00-1:30 PM IST)
Effective: March 24, 2026

Reason: Schedule optimization

Please confirm if this works for you.

Best regards,
Mani
Operations Team, Codingal
```

**You can request:**
- Different tones: "Make it more casual" or "Keep it crisp"
- Alternatives: "Give me 3 options"
- Specific types: Parent update, student welcome, team escalation

### 3. SOP Creation

**Ask your assistant:**
```
"Create an SOP for handling teacher transitions. Include: notify parent 7 days ahead, brief new teacher, conduct transition session, follow up after 3 classes."
```

**Your assistant will generate:**
- Complete SOP with all sections
- Responsibility matrix
- Escalation matrix
- SLA definitions
- Tool references

### 4. Report Generation

**Ask your assistant:**
```
"Generate my daily report with:
- 3 new sales pending (Rahul - 5 days, Priya - 2 days, Amit - 1 day)
- 5 completed today
- 2 pending >7 days (Vikram - 10 days, needs batch assignment; Sneha - 8 days, waiting for parent confirmation)
- Tickets: 12 created, 8 resolved"
```

**Output:**
A beautifully formatted daily operations report ready to share.

## 🛠️ Advanced Usage

### Using the JavaScript Skills Directly

You can also use the skills in your own scripts:

```javascript
// Timezone converter
const { TimezoneConverter } = require('./skills-mani/timezone-converter');
const tz = new TimezoneConverter();

const batch3 = tz.getBatchTiming('Batch 3', ['America/New_York']);
console.log(batch3);

// Messaging assistant
const { MessagingAssistant } = require('./skills-mani/messaging-assistant');
const msg = new MessagingAssistant();

const message = msg.draftMessage({
  type: 'parent',
  purpose: 'onboarding',
  tone: 'professional',
  details: {
    studentName: 'John Doe',
    batchInfo: 'Batch 3 (9:00-10:30 AM IST)',
    teacherName: 'Ms. Smith',
    date: 'Monday, March 24'
  }
});

// SOP generator
const { SOPGenerator } = require('./skills-mani/sop-generator');
const sop = new SOPGenerator();

const batchFormationSOP = sop.quickBatchFormationSOP({ author: 'Mani' });
console.log(batchFormationSOP);

// Report formatter
const { ReportFormatter } = require('./skills-mani/report-formatter');
const report = new ReportFormatter();

const dailyReport = report.formatDailyReport({
  newSalesPending: [
    { studentName: 'Rahul', grade: 'Grade 5', status: 'Awaiting batch', daysPending: 5 }
  ],
  completedToday: [
    { studentName: 'Priya', task: 'Onboarding completed', time: '2:30 PM' }
  ],
  tickets: { created: 12, resolved: 8 }
});
```

## 📊 Your Key Metrics Dashboard

Your assistant knows your important metrics:

| Metric | Target | Your Assistant Tracks |
|--------|--------|----------------------|
| Onboarding Completion | 95% | ✅ Yes |
| SLA - New Sales | 24h | ✅ Yes |
| SLA - Renewals | 48h | ✅ Yes |
| SLA - Transitions | 72h | ✅ Yes |
| M1 Retention | 85% | ✅ Yes |
| CSAT | 4.5/5 | ✅ Yes |

## 🌍 Supported Timezones

Your assistant can convert to/from:
- 🇺🇸 Eastern Time (ET)
- 🇺🇸 Central Time (CT)
- 🇺🇸 Mountain Time (MT)
- 🇺🇸 Pacific Time (PT)
- 🇬🇧 GMT/UK Time
- 🇦🇪 Gulf Standard Time (GST)
- 🇸🇬 Singapore Time (SGT)
- 🇯🇵 Japan Standard Time (JST)
- 🇦🇺 Australian Eastern Time (AET)

## 📝 Communication Tone Options

| Tone | Best For | Style |
|------|----------|-------|
| **Professional** | Parents, formal updates | Polished, respectful |
| **Casual** | Students, friendly check-ins | Warm, encouraging |
| **Crisp** | Team updates, reports | Bullet points, action items |

## 🔧 Customization

### Update Your Signature

Edit `mani-config.json`:
```json
"communicationPreferences": {
  "signature": "Best regards,\nMani\nOperations Team, Codingal"
}
```

### Add New Batch Slots

Edit `skills-mani/timezone-converter.js`:
```javascript
this.batchSlots = {
  'Batch 1': '06:00-07:30',
  'Batch 2': '07:30-09:00',
  // Add more...
};
```

## 💡 Example Workflows

### Scenario 1: New Student Onboarding

**Your workflow:**
1. "Check batch capacity for Grade 5"
2. "Convert Batch 4 timing to EST"
3. "Draft onboarding message for parent of Grade 5 student"
4. "Create SOP for first class preparation"

### Scenario 2: Teacher Transition

**Your workflow:**
1. "Draft teacher transition message for parent"
2. "What are the SLA requirements for transitions?"
3. "Create transition checklist SOP"
4. "Schedule follow-up reminder for 3 days"

### Scenario 3: Daily Reporting

**Your workflow:**
1. "Generate daily report with [paste your data]"
2. "Format for team update"
3. "Highlight escalations"
4. "Send to team"

## 🔐 Security Features

Your assistant includes:
- ✅ Local-only operation (no cloud)
- ✅ Encrypted memory
- ✅ No telemetry/analytics
- ✅ Audit logging
- ✅ Sandboxed code execution

## 📞 Support

If something isn't working:
1. Check the main OpenClaw docs: https://docs.openclaw.ai
2. Review SECURE-README.md for setup issues
3. Ask me - I'm your cowork! 😊

## 🎯 Learning Goals Tracking

Your assistant can help with:

**Full-Stack Development (3-month plan):**
- Explain concepts
- Review code
- Suggest resources
- Practice projects

**Power BI:**
- Dashboard design tips
- Data modeling advice
- Visualization best practices

---

**Remember:** Your assistant learns from context. The more you use it, the better it understands your workflow!

Happy coding, Mani! 🚀
