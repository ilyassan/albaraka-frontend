export class SanitizerUtil {
  static sanitizeString(input: string | null | undefined): string {
    if (!input) {
      return '';
    }

    return input
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;')
      .trim();
  }

  static sanitizeNumber(input: string | number | null | undefined): number {
    if (input === null || input === undefined || input === '') {
      return 0;
    }

    const num = typeof input === 'string' ? parseFloat(input) : input;
    return isNaN(num) ? 0 : num;
  }

  static sanitizeEmail(input: string | null | undefined): string {
    if (!input) {
      return '';
    }

    return input.toLowerCase().trim();
  }

  static stripHtmlTags(input: string | null | undefined): string {
    if (!input) {
      return '';
    }

    return input.replace(/<[^>]*>/g, '').trim();
  }

  static sanitizeFileName(input: string | null | undefined): string {
    if (!input) {
      return '';
    }

    return input
      .replace(/[^a-zA-Z0-9._-]/g, '_')
      .replace(/_{2,}/g, '_')
      .trim();
  }

  static sanitizeAccountNumber(input: string | number | null | undefined): string {
    if (!input) {
      return '';
    }

    return input.toString().replace(/\D/g, '');
  }

  static sanitizeFormData<T extends object>(data: T): T {
    const sanitized = { ...data };

    for (const key of Object.keys(sanitized)) {
      const value = (sanitized as Record<string, unknown>)[key];
      if (typeof value === 'string') {
        (sanitized as Record<string, unknown>)[key] = SanitizerUtil.sanitizeString(value);
      }
    }

    return sanitized;
  }

  static escapeRegex(input: string): string {
    return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  static isValidInput(input: string, pattern: RegExp): boolean {
    if (!input) {
      return false;
    }
    return pattern.test(input);
  }

  static truncate(input: string, maxLength: number): string {
    if (!input || input.length <= maxLength) {
      return input || '';
    }
    return input.substring(0, maxLength);
  }
}
