import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppQuoteUrl,
  clampSliderPosition,
  isValidPhone,
  normalizeEgyptianPhone,
  validateQuoteForm,
  wrapCarouselIndex,
} from './quote';

test('normalizeEgyptianPhone formats local and international numbers consistently', () => {
  assert.equal(normalizeEgyptianPhone('01201265888'), '+201201265888');
  assert.equal(normalizeEgyptianPhone('+20 120 126 5888'), '+201201265888');
  assert.equal(normalizeEgyptianPhone('00201201265888'), '+201201265888');
});

test('isValidPhone validates realistic phone numbers and rejects garbage', () => {
  assert.equal(isValidPhone('01201265888'), true);
  assert.equal(isValidPhone('+20 100 555 1234'), true);
  assert.equal(isValidPhone('123'), false);
  assert.equal(isValidPhone('abc-def'), false);
  assert.equal(isValidPhone(''), false);
});

test('validateQuoteForm returns localized errors for empty fields and passes when valid', () => {
  const emptyResult = validateQuoteForm({ name: '', phone: '', service: '', location: '' }, 'en');
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.phone);
  assert.ok(emptyResult.errors.service);
  assert.ok(emptyResult.errors.location);

  const arResult = validateQuoteForm({ name: 'أ', phone: '12', service: '', location: '' }, 'ar');
  assert.equal(arResult.valid, false);
  assert.ok(arResult.errors.name?.includes('يرجى'));

  const validResult = validateQuoteForm(
    {
      name: 'Nadia Mansour',
      phone: '01201265888',
      service: 'Deep Cleaning',
      location: 'El Gouna',
    },
    'en'
  );
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildWhatsAppQuoteUrl encodes quote fields targeting Clean Dean WhatsApp', () => {
  const url = buildWhatsAppQuoteUrl(
    {
      name: 'Karim El-Sayed',
      phone: '01201265888',
      service: 'Move-in Cleaning',
      location: 'North Coast (Sahel)',
    },
    'en'
  );
  assert.ok(url.startsWith('https://wa.me/201201265888?text='));
  const decoded = decodeURIComponent(url.split('text=')[1]);
  assert.ok(decoded.includes('Karim El-Sayed'));
  assert.ok(decoded.includes('Move-in Cleaning'));
  assert.ok(decoded.includes('North Coast (Sahel)'));
});

test('clampSliderPosition bounds slider values between 5 and 95', () => {
  assert.equal(clampSliderPosition(-10), 5);
  assert.equal(clampSliderPosition(120), 95);
  assert.equal(clampSliderPosition(42.6), 43);
  assert.equal(clampSliderPosition(Number.NaN), 50);
});

test('wrapCarouselIndex wraps cleanly in both directions', () => {
  assert.equal(wrapCarouselIndex(-1, 4), 3);
  assert.equal(wrapCarouselIndex(4, 4), 0);
  assert.equal(wrapCarouselIndex(2, 4), 2);
});
