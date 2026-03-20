/**
 * Timezone Converter Skill for Mani
 * Handles IST to international timezone conversions for Codingal batch scheduling
 */

class TimezoneConverter {
  constructor(config = {}) {
    this.defaultTimezone = config.defaultTimezone || 'Asia/Kolkata';
    this.commonTimezones = config.commonTimezones || [
      'America/New_York',
      'America/Chicago',
      'America/Denver',
      'America/Los_Angeles',
      'Europe/London',
      'Europe/Dubai',
      'Asia/Singapore',
      'Asia/Tokyo',
      'Australia/Sydney'
    ];
    this.batchSlots = config.batchSlots || {
      'Batch 1': '06:00-07:30',
      'Batch 2': '07:30-09:00',
      'Batch 3': '09:00-10:30',
      'Batch 4': '10:30-12:00',
      'Batch 5': '12:00-13:30',
      'Batch 6': '13:30-15:00',
      'Batch 7': '15:00-16:30',
      'Batch 8': '16:30-18:00',
      'Batch 9': '18:00-19:30',
      'Batch 10': '19:30-21:00'
    };
  }

  /**
   * Convert IST time to target timezone
   */
  convertFromIST(time, targetTimezone) {
    try {
      const timeStr = this.parseTime(time);
      const [hours, minutes] = timeStr.split(':').map(Number);

      // Create date objects for comparison
      const istDate = new Date();
      istDate.setHours(hours, minutes, 0, 0);

      // Calculate offset for target timezone (simplified)
      const offsets = {
        'America/New_York': -9.5,
        'America/Chicago': -10.5,
        'America/Denver': -11.5,
        'America/Los_Angeles': -12.5,
        'Europe/London': -4.5,
        'Europe/Dubai': -1.5,
        'Asia/Singapore': 2.5,
        'Asia/Tokyo': 3.5,
        'Australia/Sydney': 5.5
      };

      const offset = offsets[targetTimezone] || 0;
      const targetDate = new Date(istDate.getTime() + (offset * 60 * 60 * 1000));

      return {
        original: { time: this.formatTime(istDate), timezone: 'IST' },
        converted: {
          time: this.formatTime(targetDate),
          timezone: targetTimezone,
          dayOffset: this.getDayDifference(istDate, targetDate)
        },
        formatted: this.formatTime(targetDate)
      };
    } catch (error) {
      return { error: error.message };
    }
  }

  parseTime(time) {
    // Handle "10:00 AM", "10:00", "10AM" formats
    let normalized = time.toUpperCase().trim();
    let hours, minutes = 0;

    if (normalized.includes('AM') || normalized.includes('PM')) {
      const isPM = normalized.includes('PM');
      const timePart = normalized.replace(/[AP]M/, '').trim();
      [hours, minutes] = timePart.split(':').map(Number);
      if (isPM && hours !== 12) hours += 12;
      if (!isPM && hours === 12) hours = 0;
    } else {
      [hours, minutes] = normalized.split(':').map(Number);
    }

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  }

  formatTime(date) {
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${hours}:${minutes} ${ampm}`;
  }

  getDayDifference(date1, date2) {
    const d1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate());
    const d2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate());
    return Math.floor((d2 - d1) / (1000 * 60 * 60 * 24));
  }

  /**
   * Get batch timing in multiple timezones
   */
  getBatchTiming(batchName, targetTimezones = []) {
    const batchTime = this.batchSlots[batchName];

    if (!batchTime) {
      return { error: `Unknown batch: ${batchName}` };
    }

    const [startTime, endTime] = batchTime.split('-');
    const results = {
      batch: batchName,
      ist: { start: startTime.trim(), end: endTime.trim() },
      conversions: []
    };

    const timezones = targetTimezones.length > 0 ? targetTimezones : this.commonTimezones;

    for (const tz of timezones) {
      const startConverted = this.convertFromIST(startTime.trim(), tz);
      const endConverted = this.convertFromIST(endTime.trim(), tz);

      if (!startConverted.error && !endConverted.error) {
        results.conversions.push({
          timezone: tz,
          start: startConverted.formatted,
          end: endConverted.formatted,
          dayOffset: startConverted.converted.dayOffset
        });
      }
    }

    return results;
  }

  /**
   * Format batch timing for parent/student communication
   */
  formatForCommunication(batchName, studentTimezone) {
    const timing = this.getBatchTiming(batchName, [studentTimezone]);

    if (timing.error) {
      return timing.error;
    }

    const conversion = timing.conversions[0];

    if (conversion.dayOffset !== 0) {
      const dayText = conversion.dayOffset > 0
        ? `next day (+${conversion.dayOffset})`
        : `previous day (${conversion.dayOffset})`;

      return `${batchName}: ${conversion.start} - ${conversion.end} [${dayText}]`;
    }

    return `${batchName}: ${conversion.start} - ${conversion.end}`;
  }

  /**
   * Get all batches for a specific timezone
   */
  getAllBatchesInTimezone(targetTimezone) {
    const results = [];

    for (const [batchName, timeRange] of Object.entries(this.batchSlots)) {
      const [startTime, endTime] = timeRange.split('-');
      const startConverted = this.convertFromIST(startTime.trim(), targetTimezone);
      const endConverted = this.convertFromIST(endTime.trim(), targetTimezone);

      if (!startConverted.error && !endConverted.error) {
        results.push({
          batch: batchName,
          istTime: `${startTime.trim()} - ${endTime.trim()} IST`,
          localTime: `${startConverted.formatted} - ${endConverted.formatted}`,
          timezone: targetTimezone,
          dayOffset: startConverted.converted.dayOffset
        });
      }
    }

    return results;
  }
}

module.exports = { TimezoneConverter };
