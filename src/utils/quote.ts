export type Language = 'en' | 'ar';

export interface QuoteFormInput {
  name: string;
  phone: string;
  service: string;
  location: string;
}

export interface QuoteFormErrors {
  name?: string;
  phone?: string;
  service?: string;
  location?: string;
}

export function normalizeEgyptianPhone(rawPhone: string): string {
  const digits = rawPhone.replace(/[^\d+]/g, '');
  if (digits.startsWith('+')) {
    return digits;
  }
  if (digits.startsWith('00')) {
    return `+${digits.slice(2)}`;
  }
  if (digits.startsWith('20') && digits.length >= 11) {
    return `+${digits}`;
  }
  if (digits.startsWith('0') && digits.length === 11) {
    return `+20${digits.slice(1)}`;
  }
  return digits;
}

export function isValidPhone(rawPhone: string): boolean {
  const stripped = rawPhone.replace(/[\s\-().]/g, '');
  if (!stripped) return false;
  // Accept Egyptian numbers (01xxxxxxxxx, +201xxxxxxxxx, 02xxxxxxxx) or valid international numbers (8-15 digits)
  const digitsOnly = stripped.replace(/^\+/, '');
  return /^\d{8,15}$/.test(digitsOnly);
}

export function validateQuoteForm(
  input: QuoteFormInput,
  lang: Language = 'en'
): { valid: boolean; errors: QuoteFormErrors } {
  const errors: QuoteFormErrors = {};
  const isAr = lang === 'ar';

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = isAr
      ? 'يرجى إدخال الاسم الكامل (حرفان على الأقل).'
      : 'Please enter your full name (at least 2 characters).';
  }

  if (!isValidPhone(input.phone)) {
    errors.phone = isAr
      ? 'يرجى إدخال رقم هاتف أو واتساب صحيح (مثال: 01201265888).'
      : 'Please enter a valid phone or WhatsApp number (e.g., 01201265888).';
  }

  if (!input.service.trim()) {
    errors.service = isAr
      ? 'يرجى اختيار الخدمة المطلوبة.'
      : 'Please select a service.';
  }

  if (!input.location.trim()) {
    errors.location = isAr
      ? 'يرجى اختيار المنطقة أو المدينة.'
      : 'Please select your location.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppQuoteUrl(input: QuoteFormInput, lang: Language = 'en'): string {
  const base = 'https://wa.me/201201265888';
  const lines =
    lang === 'ar'
      ? [
          'مرحباً كلين دين، أود الحصول على عرض سعر بدون معاينة:',
          `الاسم: ${input.name.trim()}`,
          `الهاتف: ${input.phone.trim()}`,
          `الخدمة: ${input.service.trim()}`,
          `الموقع: ${input.location.trim()}`,
        ]
      : [
          'Hello Clean Dean, I would like a remote price quote:',
          `Name: ${input.name.trim()}`,
          `Phone: ${input.phone.trim()}`,
          `Service: ${input.service.trim()}`,
          `Location: ${input.location.trim()}`,
        ];

  return `${base}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function clampSliderPosition(value: number): number {
  if (Number.isNaN(value)) return 50;
  return Math.min(95, Math.max(5, Math.round(value)));
}

export function wrapCarouselIndex(nextIndex: number, length: number): number {
  if (length <= 0) return 0;
  return ((nextIndex % length) + length) % length;
}
