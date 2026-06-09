import { describe, it, expect } from 'vitest';
import { formatCurrencyID, formatCurrencyIDOrFallback, formatWeightGram, formatDateID } from './format';

describe('formatCurrencyID', () => {
  it('formats integer in IDR', () => {
    expect(formatCurrencyID(15000)).toBe('Rp\u00a015.000');
  });

  it('formats zero', () => {
    expect(formatCurrencyID(0)).toBe('Rp\u00a00');
  });

  it('formats large number', () => {
    expect(formatCurrencyID(1000000)).toBe('Rp\u00a01.000.000');
  });

  it('formats number with decimal (ignored due to maxFractionDigits=0)', () => {
    expect(formatCurrencyID(15000.75)).toBe('Rp\u00a015.001');
  });
});

describe('formatCurrencyIDOrFallback', () => {
  it('returns formatted currency for number', () => {
    expect(formatCurrencyIDOrFallback(50000)).toBe('Rp\u00a050.000');
  });

  it('returns fallback for null', () => {
    expect(formatCurrencyIDOrFallback(null)).toBe('N/A');
  });

  it('returns fallback for undefined', () => {
    expect(formatCurrencyIDOrFallback(undefined)).toBe('N/A');
  });

  it('uses custom fallback', () => {
    expect(formatCurrencyIDOrFallback(null, '-')).toBe('-');
  });
});

describe('formatWeightGram', () => {
  it('formats under 1000 as gr', () => {
    expect(formatWeightGram(500)).toBe('500 gr');
  });

  it('formats 1000+ as kg', () => {
    expect(formatWeightGram(1500)).toBe('1,5 kg');
  });

  it('returns fallback for null', () => {
    expect(formatWeightGram(null)).toBe('-');
  });

  it('returns fallback for 0', () => {
    expect(formatWeightGram(0)).toBe('-');
  });

  it('returns fallback for negative', () => {
    expect(formatWeightGram(-5)).toBe('-');
  });

  it('uses custom fallback', () => {
    expect(formatWeightGram(0, 'N/A')).toBe('N/A');
  });
});

describe('formatDateID', () => {
  it('formats date string', () => {
    const result = formatDateID('2024-01-15');
    expect(result).toContain('Januari');
    expect(result).toContain('2024');
    expect(result).toContain('15');
  });

  it('formats Date object', () => {
    const result = formatDateID(new Date(2024, 0, 15));
    expect(result).toContain('Januari');
  });

  it('includes time when withTime is true', () => {
    const result = formatDateID('2024-01-15T10:30:00', { withTime: true });
    expect(result).toContain('10');
    expect(result).toContain('30');
  });

  it('throws RangeError for invalid date', () => {
    expect(() => formatDateID('not-a-date')).toThrow(RangeError);
  });
});
