# 📋 Message Templates for Mani

Quick-copy templates for common communication scenarios at Codingal.

## 🏃 Quick Use

```javascript
const { MessagingAssistant } = require('../messaging-assistant');
const assistant = new MessagingAssistant();

// Quick parent update
const message = assistant.quickParentUpdate('John Doe', 'onboarding', {
  batchInfo: 'Batch 3 (9:00-10:30 AM IST)',
  teacherName: 'Ms. Smith',
  date: 'Monday, March 24'
});

console.log(message);
```

## 📁 Template Categories

### 1. Parent Communication
- `parent-onboarding-professional.md`
- `parent-batch-change.md`
- `parent-teacher-change.md`
- `parent-reminder.md`

### 2. Student Communication
- `student-welcome.md`
- `student-encouragement.md`

### 3. Team Communication
- `team-update.md`
- `escalation-request.md`

### 4. SOP Templates
Located in `/sops/` directory.

## 🎯 Usage Tips

1. **Always customize** the bracketed placeholders `[like this]`
2. **Review tone** before sending - professional vs casual
3. **Add personal touches** for relationship building
4. **Save successful templates** for future reuse

## 🔄 Template Variables

Common variables used across templates:

| Variable | Description | Example |
|----------|-------------|---------|
| `[Student Name]` | Student's full name | John Doe |
| `[Parent Name]` | Parent's name | Mrs. Doe |
| `[Batch Info]` | Batch timing details | Batch 3 (9:00-10:30 AM IST) |
| `[Teacher Name]` | Teacher's name | Ms. Smith |
| `[Date]` | Relevant date | Monday, March 24 |
| `[Course Name]` | Course title | Python Fundamentals |
