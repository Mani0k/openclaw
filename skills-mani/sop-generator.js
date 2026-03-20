/**
 * SOP Generator Skill for Mani
 * Creates structured Standard Operating Procedures from rough ideas
 */

class SOPGenerator {
  constructor(config = {}) {
    this.defaultSections = config.sections || [
      'Objective',
      'Scope',
      'Responsibilities',
      'Process Steps',
      'Escalation Matrix',
      'Tools & Resources',
      'SLA',
      'Version History'
    ];
    this.company = config.company || 'Codingal';
  }

  /**
   * Generate a complete SOP from rough input
   * @param {Object} input - SOP details
   * @returns {string} Formatted SOP
   */
  generateSOP(input) {
    const {
      title,
      category,      // 'batch_formation', 'teacher_transition', 'support', 'sales_handoff'
      objective,
      scope,
      responsibilities,
      processSteps,
      escalationMatrix,
      tools,
      sla,
      notes,
      author,
      version = '1.0'
    } = input;

    const sop = [];

    // Header
    sop.push(this.generateHeader(title, category, version, author));
    sop.push('');

    // Sections
    if (objective) {
      sop.push(this.generateSection('Objective', objective));
    }

    if (scope) {
      sop.push(this.generateSection('Scope', scope));
    }

    if (responsibilities) {
      sop.push(this.generateResponsibilitiesSection(responsibilities));
    }

    if (processSteps) {
      sop.push(this.generateProcessSection(processSteps));
    }

    if (escalationMatrix) {
      sop.push(this.generateEscalationSection(escalationMatrix));
    }

    if (tools) {
      sop.push(this.generateToolsSection(tools));
    }

    if (sla) {
      sop.push(this.generateSLASection(sla));
    }

    if (notes) {
      sop.push(this.generateSection('Additional Notes', notes));
    }

    // Footer
    sop.push(this.generateVersionHistory(version, author));

    return sop.join('\n');
  }

  generateHeader(title, category, version, author) {
    const categoryDisplay = category ? category.replace(/_/g, ' ').toUpperCase() : 'SOP';
    const date = new Date().toISOString().split('T')[0];

    return `================================================================================
${this.company.toUpperCase()} - STANDARD OPERATING PROCEDURE
================================================================================

Document Title: ${title}
Category: ${categoryDisplay}
Version: ${version}
Author: ${author || 'Operations Team'}
Date Created: ${date}
Status: Active

================================================================================`;
  }

  generateSection(title, content) {
    return `## ${title}

${content}

---`;
  }

  generateResponsibilitiesSection(responsibilities) {
    let content = '## Responsibilities\n\n';

    if (Array.isArray(responsibilities)) {
      responsibilities.forEach((resp, index) => {
        content += `${index + 1}. **${resp.role}**\n`;
        resp.tasks.forEach(task => {
          content += `   - ${task}\n`;
        });
        content += '\n';
      });
    } else if (typeof responsibilities === 'object') {
      Object.entries(responsibilities).forEach(([role, tasks]) => {
        content += `**${role}**\n`;
        if (Array.isArray(tasks)) {
          tasks.forEach(task => content += `- ${task}\n`);
        } else {
          content += `- ${tasks}\n`;
        }
        content += '\n';
      });
    } else {
      content += responsibilities + '\n';
    }

    return content + '---\n';
  }

  generateProcessSection(steps) {
    let content = '## Process Steps\n\n';

    if (Array.isArray(steps)) {
      steps.forEach((step, index) => {
        if (typeof step === 'object') {
          content += `### Step ${index + 1}: ${step.title}\n\n`;
          content += `${step.description}\n\n`;

          if (step.substeps) {
            step.substeps.forEach((substep, subIndex) => {
              content += `${index + 1}.${subIndex + 1}. ${substep}\n`;
            });
            content += '\n';
          }

          if (step.notes) {
            content += `**Note:** ${step.notes}\n\n`;
          }
        } else {
          content += `${index + 1}. ${step}\n`;
        }
      });
    } else {
      content += steps + '\n';
    }

    return content + '\n---\n';
  }

  generateEscalationSection(matrix) {
    let content = '## Escalation Matrix\n\n';
    content += '| Issue Type | First Response | Escalation Level 1 | Escalation Level 2 |\n';
    content += '|------------|----------------|-------------------|-------------------|\n';

    if (Array.isArray(matrix)) {
      matrix.forEach(item => {
        content += `| ${item.issue} | ${item.firstResponse} | ${item.level1} | ${item.level2} |\n`;
      });
    } else if (typeof matrix === 'object') {
      Object.entries(matrix).forEach(([issue, levels]) => {
        content += `| ${issue} | ${levels.first} | ${levels.level1} | ${levels.level2} |\n`;
      });
    }

    return content + '\n---\n';
  }

  generateToolsSection(tools) {
    let content = '## Tools & Resources\n\n';

    if (Array.isArray(tools)) {
      tools.forEach(tool => {
        if (typeof tool === 'object') {
          content += `**${tool.name}**\n`;
          content += `- Purpose: ${tool.purpose}\n`;
          content += `- Access: ${tool.access || 'Standard'}\n`;
          if (tool.link) content += `- Link: ${tool.link}\n`;
          content += '\n';
        } else {
          content += `- ${tool}\n`;
        }
      });
    } else {
      content += tools + '\n';
    }

    return content + '---\n';
  }

  generateSLASection(sla) {
    let content = '## Service Level Agreement (SLA)\n\n';

    if (typeof sla === 'object') {
      Object.entries(sla).forEach(([metric, timeframe]) => {
        content += `- **${metric}**: ${timeframe}\n`;
      });
    } else {
      content += sla + '\n';
    }

    return content + '\n---\n';
  }

  generateVersionHistory(version, author) {
    const date = new Date().toISOString().split('T')[0];

    return `## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| ${version} | ${date} | ${author || 'Operations Team'} | Initial version |

---

**Document Control:**
- Review Cycle: Quarterly
- Next Review: ${this.getNextReviewDate(date)}
- Approval: Operations Manager

**Distribution:** Operations Team, Support Team, Sales Team`;
  }

  getNextReviewDate(currentDate) {
    const date = new Date(currentDate);
    date.setMonth(date.getMonth() + 3);
    return date.toISOString().split('T')[0];
  }

  /**
   * Quick SOP generators for common scenarios
   */
  quickBatchFormationSOP(details) {
    return this.generateSOP({
      title: 'Batch Formation Process',
      category: 'batch_formation',
      objective: 'Standardize the process of creating and assigning student batches based on region, grade, time slots, and seat availability.',
      scope: 'Applicable to all new student enrollments and batch changes.',
      responsibilities: {
        'Operations Manager': [
          'Review enrollment data',
          'Assess batch capacity',
          'Assign students to batches',
          'Coordinate with Teacher Ops'
        ],
        'Sales Team': [
          'Capture student preferences',
          'Communicate available slots',
          'Set expectations on teacher continuity'
        ],
        'Teacher Ops': [
          'Confirm teacher availability',
          'Provide batch capacity updates',
          'Support transition planning'
        ]
      },
      processSteps: [
        { title: 'Receive Enrollment', description: 'Get student details from Sales via LeadSquared' },
        { title: 'Check Availability', description: 'Review batch capacity in Supabase dashboard' },
        { title: 'Match Requirements', description: 'Match student grade, region, and time preferences' },
        { title: 'Assign Batch', description: 'Assign to appropriate batch tier (Plus/Premier)' },
        { title: 'Notify Stakeholders', description: 'Send confirmation to parent, student, and teacher' },
        { title: 'Update Systems', description: 'Update LMS and LeadSquared with batch assignment' }
      ],
      escalationMatrix: [
        { issue: 'No available batches', firstResponse: 'Check alternative time slots', level1: 'Operations Manager', level2: 'Head of Operations' },
        { issue: 'Grade mismatch', firstResponse: 'Verify student grade', level1: 'Academic Team', level2: 'Academic Head' },
        { issue: 'Language preference unavailable', firstResponse: 'Check all language options', level1: 'Teacher Ops', level2: 'Operations Manager' }
      ],
      tools: [
        { name: 'LeadSquared', purpose: 'Student enrollment data', access: 'Operations Team' },
        { name: 'Supabase', purpose: 'Batch capacity and assignments', access: 'Operations + Dev' },
        { name: 'LMS', purpose: 'Student portal updates', access: 'All Teams' },
        { name: 'ZOKO', purpose: 'Parent communication', access: 'Operations + Support' }
      ],
      sla: {
        'Batch Assignment': 'Within 24 hours of enrollment',
        'Parent Notification': 'Within 2 hours of assignment',
        'System Updates': 'Same day'
      },
      ...details
    });
  }

  quickTeacherTransitionSOP(details) {
    return this.generateSOP({
      title: 'Teacher Transition Process',
      category: 'teacher_transition',
      objective: 'Ensure smooth teacher transitions while maintaining learning continuity and managing parent expectations.',
      scope: 'Applicable to all teacher changes including renewals, replacements, and optimizations.',
      responsibilities: {
        'Operations Manager': [
          'Identify need for transition',
          'Coordinate with Teacher Ops',
          'Communicate with parents',
          'Monitor transition success'
        ],
        'Teacher Ops': [
          'Identify replacement teacher',
          'Brief new teacher on student progress',
          'Schedule transition session',
          'Provide ongoing support'
        ],
        'Support Team': [
          'Handle parent queries',
          'Document transition feedback',
          'Escalate concerns if needed'
        ]
      },
      processSteps: [
        { title: 'Identify Transition Need', description: 'Determine reason: renewal, replacement, or optimization' },
        { title: 'Select New Teacher', description: 'Match based on grade, course, and availability' },
        { title: 'Prepare Handover', description: 'New teacher reviews student progress and notes' },
        { title: 'Notify Parent', description: 'Send transition message with new teacher details' },
        { title: 'Conduct Transition', description: 'First class with new teacher, introduce and align' },
        { title: 'Follow Up', description: 'Check in after 2-3 classes, address any concerns' }
      ],
      escalationMatrix: [
        { issue: 'Parent refuses transition', firstResponse: 'Explain continuity measures', level1: 'Operations Manager', level2: 'Head of Operations' },
        { issue: 'No suitable replacement', firstResponse: 'Expand search criteria', level1: 'Teacher Ops', level2: 'Academic Head' },
        { issue: 'Student progress concerns', firstResponse: 'Schedule review session', level1: 'Academic Team', level2: 'Academic Head' }
      ],
      tools: [
        { name: 'LMS', purpose: 'Student progress data', access: 'All Teams' },
        { name: 'Teacher Portal', purpose: 'Teacher assignment', access: 'Teacher Ops' },
        { name: 'ZOKO', purpose: 'Parent communication', access: 'Operations + Support' }
      ],
      sla: {
        'Transition Notice': 'Minimum 7 days before change',
        'Parent Communication': 'Within 24 hours of decision',
        'Follow-up Check': 'Within 72 hours of transition'
      },
      notes: 'Important: Teacher continuity is not guaranteed after renewal. Set this expectation early in the parent journey.',
      ...details
    });
  }
}

module.exports = { SOPGenerator };
