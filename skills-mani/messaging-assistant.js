/**
 * Messaging Assistant Skill for Mani
 * Drafts professional, casual, and crisp messages for different audiences
 */

class MessagingAssistant {
  constructor(config = {}) {
    this.userName = config.userName || 'Mani';
    this.company = config.company || 'Codingal';
    this.defaultTone = config.defaultTone || 'professional';
    this.signature = config.signature || `Best regards,\nMani\nOperations Team, Codingal`;
  }

  /**
   * Draft a message based on context and audience
   * @param {Object} options - Message options
   * @returns {string} Formatted message
   */
  draftMessage(options) {
    const {
      type,           // 'parent', 'student', 'team', 'escalation'
      purpose,        // 'onboarding', 'batch_change', 'teacher_change', 'reminder', 'follow_up'
      tone,           // 'professional', 'casual', 'crisp'
      details,        // Object with specific details
      includeEmoji,    // Boolean
      alternatives    // Boolean - provide multiple options
    } = options;

    const selectedTone = tone || this.getDefaultTone(type);
    const shouldUseEmoji = includeEmoji !== undefined ? includeEmoji : (selectedTone === 'casual');

    let message = '';

    switch (type) {
      case 'parent':
        message = this.draftParentMessage(purpose, selectedTone, details, shouldUseEmoji);
        break;
      case 'student':
        message = this.draftStudentMessage(purpose, selectedTone, details, shouldUseEmoji);
        break;
      case 'team':
        message = this.draftTeamMessage(purpose, selectedTone, details, shouldUseEmoji);
        break;
      case 'escalation':
        message = this.draftEscalationMessage(purpose, selectedTone, details, shouldUseEmoji);
        break;
      default:
        message = this.draftGenericMessage(purpose, selectedTone, details, shouldUseEmoji);
    }

    if (alternatives) {
      return this.generateAlternatives(message, options);
    }

    return message;
  }

  /**
   * Draft message for parents
   */
  draftParentMessage(purpose, tone, details, useEmoji) {
    const studentName = details?.studentName || '[Student Name]';
    const batchInfo = details?.batchInfo || '[Batch Details]';
    const teacherName = details?.teacherName || '[Teacher Name]';
    const date = details?.date || '[Date]';

    const templates = {
      onboarding: {
        professional: `Dear Parent,

Welcome to Codingal! We're excited to have ${studentName} join us.

Your child's coding journey begins on ${date} with ${batchInfo}. Here are the details:

📅 Start Date: ${date}
👨‍🏫 Teacher: ${teacherName}
⏰ Class Timing: ${batchInfo}

What to expect in the first class:
• Introduction to the platform
• Course overview and goal setting
• Ice-breaker activities

Please ensure ${studentName} is ready 5 minutes before the class starts with:
✓ Stable internet connection
✓ Laptop/desktop with camera
✓ Quiet environment

If you have any questions, feel free to reach out.

${this.signature}`,

        casual: `Hi there! 👋

Welcome to the Codingal family! We're so excited to have ${studentName} start their coding adventure with us 🚀

First class details:
📅 ${date}
⏰ ${batchInfo}
👨‍🏫 ${teacherName}

Quick checklist for the first day:
✅ Laptop ready
✅ Good internet
✅ Excitement levels high! 😊

${studentName} is going to love it! See you in class.

${this.signature}`,

        crisp: `Codingal Onboarding - ${studentName}

Class Details:
• Date: ${date}
• Time: ${batchInfo}
• Teacher: ${teacherName}

First Class Agenda:
1. Platform walkthrough
2. Course overview
3. Goal setting

Requirements: Laptop, stable internet, camera enabled.

Questions? Reply here.

${this.signature}`
      },

      batch_change: {
        professional: `Dear Parent,

We need to update ${studentName}'s batch schedule. Here are the new details:

Current: ${details?.currentBatch || '[Current Batch]'}
New: ${batchInfo}
Effective Date: ${date}

Reason for change: ${details?.reason || 'Schedule optimization'}

The new timing works as follows:
${details?.timezoneInfo || ''}

Please confirm if this works for you. If not, let us know your preferred alternatives and we'll do our best to accommodate.

${this.signature}`,

        casual: `Hi! Quick update about ${studentName}'s class schedule 📅

We're moving them to a new batch:
• From: ${details?.currentBatch || '[Current]'}
• To: ${batchInfo}
• Starting: ${date}

Why? ${details?.reason || 'Better fit for their learning journey'} 😊

Does this timing work? Let me know!

${this.signature}`,

        crisp: `Batch Change Notification - ${studentName}

Change Summary:
• Current: ${details?.currentBatch || '[Current]'}
• New: ${batchInfo}
• Effective: ${date}

Action Required: Confirm acceptance or propose alternatives.

${this.signature}`
      },

      teacher_change: {
        professional: `Dear Parent,

I wanted to personally inform you about a change in ${studentName}'s teaching arrangement.

Current Teacher: ${details?.currentTeacher || '[Current Teacher]'}
New Teacher: ${teacherName}
Effective Date: ${date}

${teacherName} is equally qualified and experienced in teaching ${details?.courseName || 'this course'}. They'll ensure a smooth transition and continuity in ${studentName}'s learning.

The class timing remains unchanged: ${batchInfo}

Please let me know if you have any concerns.

${this.signature}`,

        crisp: `Teacher Transition - ${studentName}

Transition Details:
• From: ${details?.currentTeacher || '[Current]'}
• To: ${teacherName}
• Effective: ${date}
• Class Time: ${batchInfo} (unchanged)

${teacherName} will ensure continuity and maintain the same learning standards.

Questions? I'm here to help.

${this.signature}`
      },

      reminder: {
        professional: `Dear Parent,

This is a friendly reminder about ${studentName}'s upcoming class:

📅 Tomorrow, ${date}
⏰ ${batchInfo}
👨‍🏫 ${teacherName}

Please ensure ${studentName} is prepared and joins 5 minutes early.

Looking forward to another great session!

${this.signature}`,

        casual: `Hi! Just a quick reminder 🔔

${studentName} has class tomorrow:
📅 ${date}
⏰ ${batchInfo}

See you there! 👋

${this.signature}`,

        crisp: `Class Reminder - ${studentName}

Tomorrow: ${date} | ${batchInfo}
Teacher: ${teacherName}

${this.signature}`
      }
    };

    return templates[onboarding]?.[tone] || templates[onboarding]?.professional || 'Template not found';
  }

  /**
   * Draft message for students
   */
  draftStudentMessage(purpose, tone, details, useEmoji) {
    const studentName = details?.studentName || 'there';
    const batchInfo = details?.batchInfo || '[Batch Details]';
    const teacherName = details?.teacherName || '[Teacher Name]';

    const templates = {
      welcome: {
        casual: `Hey ${studentName}! 🎉

Welcome to Codingal! I'm Mani from the Operations team.

Your coding classes start soon:
📅 ${details?.date || '[Date]'}
⏰ ${batchInfo}
👨‍🏫 ${teacherName}

Get ready to build some awesome projects! 🚀

See you in class!
Mani`,

        professional: `Hi ${studentName},

Welcome to Codingal! I'm Mani, your Operations Manager.

Your first class is scheduled for:
• Date: ${details?.date || '[Date]'}
• Time: ${batchInfo}
• Teacher: ${teacherName}

We're excited to see what you'll create!

Best,
Mani
Operations Team, Codingal`
      },

      encouragement: {
        casual: `Hey ${studentName}! 👋

Just wanted to say - you're doing great! Keep up the awesome work on ${details?.projectName || 'your projects'}! 🌟

Questions? Just ask!

Mani`,

        professional: `Hi ${studentName},

I wanted to acknowledge your excellent progress in ${details?.courseName || 'your course'}. Your dedication is showing in your work!

Keep it up!

Best,
Mani`
      }
    };

    return templates[purpose]?.[tone] || templates[purpose]?.casual || 'Template not found';
  }

  /**
   * Draft message for team/internal
   */
  draftTeamMessage(purpose, tone, details, useEmoji) {
    const templates = {
      update: {
        crisp: `Team Update - ${details?.topic || '[Topic]'}

Status: ${details?.status || '[Status]'}
Action Items:
${details?.actionItems?.map(item => `• ${item}`).join('\n') || '• [Action items]'}

Next Update: ${details?.nextUpdate || '[Date]'}

-${this.userName}`,

        professional: `Hi Team,

Quick update on ${details?.topic || 'our project'}:

${details?.content || '[Update details]'}

Action Required:
${details?.actionItems?.map(item => `• ${item}`).join('\n') || '• [Action items]'}

Let me know if you have questions.

${this.signature}`
      },

      escalation: {
        crisp: `ESCALATION: ${details?.issue || '[Issue]'}

Student: ${details?.studentName || '[Name]'}
Parent: ${details?.parentName || '[Name]'}
Issue: ${details?.description || '[Description]'}
Attempts Made: ${details?.attempts || '0'}

Immediate Action Required: ${details?.actionRequired || '[Action]'}

-${this.userName}`,

        professional: `Hi ${details?.escalateTo || 'Team'},

Escalation required for the following:

Student: ${details?.studentName || '[Name]'}
Issue: ${details?.description || '[Description]'}

Previous attempts: ${details?.attempts || 'None'}

Recommended action: ${details?.actionRequired || '[Action]'}

Please advise.

${this.signature}`
      }
    };

    return templates[purpose]?.[tone] || templates[purpose]?.crisp || 'Template not found';
  }

  /**
   * Draft escalation message
   */
  draftEscalationMessage(purpose, tone, details, useEmoji) {
    return this.draftTeamMessage('escalation', tone, details, useEmoji);
  }

  /**
   * Get default tone based on message type
   */
  getDefaultTone(type) {
    const defaults = {
      parent: 'professional',
      student: 'casual',
      team: 'crisp',
      escalation: 'crisp'
    };
    return defaults[type] || this.defaultTone;
  }

  /**
   * Generate alternative versions of a message
   */
  generateAlternatives(baseMessage, options) {
    const alternatives = [];
    const tones = ['professional', 'casual', 'crisp'];

    for (const tone of tones) {
      if (tone !== options.tone) {
        const altOptions = { ...options, tone, alternatives: false };
        alternatives.push({
          tone,
          message: this.draftMessage(altOptions)
        });
      }
    }

    return {
      primary: baseMessage,
      alternatives
    };
  }

  /**
   * Quick message generators
   */
  quickParentUpdate(studentName, updateType, details) {
    return this.draftMessage({
      type: 'parent',
      purpose: updateType,
      tone: 'professional',
      details: { studentName, ...details }
    });
  }

  quickTeamUpdate(topic, status, actionItems) {
    return this.draftMessage({
      type: 'team',
      purpose: 'update',
      tone: 'crisp',
      details: { topic, status, actionItems }
    });
  }

  quickEscalation(issue, studentName, actionRequired) {
    return this.draftMessage({
      type: 'escalation',
      purpose: 'escalation',
      tone: 'crisp',
      details: { issue, studentName, actionRequired }
    });
  }
}

module.exports = { MessagingAssistant };
