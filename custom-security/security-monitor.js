/**
 * Security Monitor for OpenClaw Personal Assistant
 * Monitors and logs security-relevant events
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

class SecurityMonitor {
  constructor(config = {}) {
    this.config = {
      auditLogPath: config.auditLogPath || path.join(process.env.HOME || process.env.USERPROFILE, '.openclaw/logs/audit.log'),
      maxLogSize: config.maxLogSize || 10 * 1024 * 1024, // 10MB
      retentionDays: config.retentionDays || 90,
      ...config
    };

    this.sessionId = crypto.randomUUID();
    this.startTime = Date.now();
  }

  /**
   * Log a security event
   */
  log(event) {
    const entry = {
      timestamp: new Date().toISOString(),
      sessionId: this.sessionId,
      eventType: event.type,
      severity: event.severity || 'info',
      message: event.message,
      metadata: this.sanitizeMetadata(event.metadata || {}),
      sourceIp: event.sourceIp || 'localhost'
    };

    const logLine = JSON.stringify(entry) + '\n';

    // Append to audit log
    fs.appendFileSync(this.config.auditLogPath, logLine);

    // Also log to console for monitoring
    if (entry.severity === 'critical' || entry.severity === 'high') {
      console.error(`[SECURITY ${entry.severity.toUpperCase()}] ${entry.message}`);
    }
  }

  /**
   * Log authentication events
   */
  logAuth(success, username, metadata = {}) {
    this.log({
      type: 'AUTHENTICATION',
      severity: success ? 'info' : 'warning',
      message: success ? 'Authentication successful' : 'Authentication failed',
      metadata: { username, success, ...metadata }
    });
  }

  /**
   * Log file access events
   */
  logFileAccess(operation, filepath, success, metadata = {}) {
    this.log({
      type: 'FILE_ACCESS',
      severity: 'info',
      message: `File ${operation}: ${filepath}`,
      metadata: { operation, filepath: this.redactPath(filepath), success, ...metadata }
    });
  }

  /**
   * Log command execution
   */
  logCommandExecution(command, allowed, metadata = {}) {
    this.log({
      type: 'COMMAND_EXECUTION',
      severity: allowed ? 'info' : 'high',
      message: allowed ? 'Command executed' : 'Blocked command execution attempt',
      metadata: { command: this.redactCommand(command), allowed, ...metadata }
    });
  }

  /**
   * Log network requests
   */
  logNetworkRequest(url, method, allowed, metadata = {}) {
    this.log({
      type: 'NETWORK_REQUEST',
      severity: allowed ? 'info' : 'high',
      message: allowed ? 'Network request allowed' : 'Blocked network request',
      metadata: { url: this.redactUrl(url), method, allowed, ...metadata }
    });
  }

  /**
   * Log potential security threats
   */
  logThreat(type, details, severity = 'high') {
    this.log({
      type: 'THREAT_DETECTED',
      severity,
      message: `Security threat detected: ${type}`,
      metadata: { threatType: type, details }
    });
  }

  /**
   * Sanitize sensitive metadata
   */
  sanitizeMetadata(metadata) {
    const sensitiveKeys = ['password', 'token', 'secret', 'key', 'credential', 'apiKey'];
    const sanitized = { ...metadata };

    for (const key of Object.keys(sanitized)) {
      if (sensitiveKeys.some(sk => key.toLowerCase().includes(sk))) {
        sanitized[key] = '[REDACTED]';
      }
    }

    return sanitized;
  }

  /**
   * Redact file paths for privacy
   */
  redactPath(filepath) {
    const home = process.env.HOME || process.env.USERPROFILE;
    if (home && filepath.startsWith(home)) {
      return filepath.replace(home, '~');
    }
    return filepath;
  }

  /**
   * Redact sensitive command parts
   */
  redactCommand(command) {
    // Redact anything that looks like an API key or token
    return command
      .replace(/sk-[a-zA-Z0-9]{20,}/g, '[API_KEY_REDACTED]')
      .replace(/[a-f0-9]{32,}/g, '[TOKEN_REDACTED]');
  }

  /**
   * Redact URL parameters
   */
  redactUrl(url) {
    try {
      const parsed = new URL(url);
      parsed.searchParams.forEach((value, key) => {
        if (/key|token|secret|password/i.test(key)) {
          parsed.searchParams.set(key, '[REDACTED]');
        }
      });
      return parsed.toString();
    } catch {
      return '[INVALID_URL]';
    }
  }

  /**
   * Rotate audit logs if they get too large
   */
  rotateLogs() {
    const logPath = this.config.auditLogPath;

    if (!fs.existsSync(logPath)) return;

    const stats = fs.statSync(logPath);

    if (stats.size > this.config.maxLogSize) {
      const rotatedPath = `${logPath}.${Date.now()}.gz`;
      const gzip = require('zlib').createGzip();
      const source = fs.createReadStream(logPath);
      const destination = fs.createWriteStream(rotatedPath);

      source.pipe(gzip).pipe(destination);

      destination.on('finish', () => {
        fs.unlinkSync(logPath);
        fs.appendFileSync(logPath, ''); // Create new empty log

        this.log({
          type: 'LOG_ROTATION',
          severity: 'info',
          message: 'Audit log rotated',
          metadata: { rotatedTo: rotatedPath, previousSize: stats.size }
        });
      });
    }
  }

  /**
   * Cleanup old logs
   */
  cleanupOldLogs() {
    const logDir = path.dirname(this.config.auditLogPath);
    const cutoffDate = Date.now() - (this.config.retentionDays * 24 * 60 * 60 * 1000);

    if (!fs.existsSync(logDir)) return;

    const files = fs.readdirSync(logDir);

    for (const file of files) {
      if (file.endsWith('.gz')) {
        const filePath = path.join(logDir, file);
        const stats = fs.statSync(filePath);

        if (stats.mtimeMs < cutoffDate) {
          fs.unlinkSync(filePath);

          this.log({
            type: 'LOG_CLEANUP',
            severity: 'info',
            message: 'Old audit log deleted',
            metadata: { deletedFile: file }
          });
        }
      }
    }
  }

  /**
   * Get security statistics
   */
  getStats() {
    return {
      sessionId: this.sessionId,
      uptime: Date.now() - this.startTime,
      logPath: this.config.auditLogPath
    };
  }
}

// Export for use in OpenClaw
module.exports = { SecurityMonitor };

// If run directly, show help
if (require.main === module) {
  console.log('OpenClaw Security Monitor');
  console.log('========================');
  console.log('This module provides security monitoring for your personal assistant.');
  console.log('');
  console.log('Usage:');
  console.log('  const { SecurityMonitor } = require("./security-monitor");');
  console.log('  const monitor = new SecurityMonitor();');
  console.log('  monitor.logAuth(true, "user@example.com");');
  console.log('');
}
