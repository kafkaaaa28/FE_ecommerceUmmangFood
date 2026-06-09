import { describe, it, expect } from 'vitest';
import { asRecord, unwrapDataPayload, asString, asNullableString, asNumber, asNumberOrDefault, asBoolean } from './normalizer.helpers';

describe('asRecord', () => {
  it('returns record for plain object', () => {
    expect(asRecord({ a: 1 })).toEqual({ a: 1 });
  });

  it('returns null for null', () => {
    expect(asRecord(null)).toBeNull();
  });

  it('returns null for array', () => {
    expect(asRecord([1, 2, 3])).toBeNull();
  });

  it('returns null for string', () => {
    expect(asRecord('hello')).toBeNull();
  });

  it('returns null for number', () => {
    expect(asRecord(42)).toBeNull();
  });
});

describe('unwrapDataPayload', () => {
  it('returns value if no data key', () => {
    expect(unwrapDataPayload({ a: 1 })).toEqual({ a: 1 });
  });

  it('unwraps single nested data', () => {
    expect(unwrapDataPayload({ data: { name: 'test' } })).toEqual({ name: 'test' });
  });

  it('unwraps deeply nested data', () => {
    expect(unwrapDataPayload({ data: { data: { name: 'deep' } } })).toEqual({ name: 'deep' });
  });

  it('returns non-object value as-is', () => {
    expect(unwrapDataPayload('hello')).toBe('hello');
  });

  it('handles empty data', () => {
    expect(unwrapDataPayload({ data: null })).toBeNull();
  });
});

describe('asString', () => {
  it('returns string unchanged', () => {
    expect(asString('hello')).toBe('hello');
  });

  it('converts number to string', () => {
    expect(asString(42)).toBe('42');
  });

  it('converts Date to ISO string', () => {
    const date = new Date('2024-01-01');
    expect(asString(date)).toBe(date.toISOString());
  });

  it('returns empty for boolean', () => {
    expect(asString(true)).toBe('');
  });

  it('returns empty for null', () => {
    expect(asString(null)).toBe('');
  });

  it('returns empty for undefined', () => {
    expect(asString(undefined)).toBe('');
  });
});

describe('asNullableString', () => {
  it('returns string for valid string', () => {
    expect(asNullableString('hello')).toBe('hello');
  });

  it('returns null for empty string', () => {
    expect(asNullableString('')).toBeNull();
  });

  it('converts number to string (non-empty)', () => {
    expect(asNullableString(42)).toBe('42');
  });
});

describe('asNumber', () => {
  it('returns number for valid number', () => {
    expect(asNumber(42)).toBe(42);
  });

  it('returns number for numeric string', () => {
    expect(asNumber('42')).toBe(42);
  });

  it('returns null for non-numeric string', () => {
    expect(asNumber('abc')).toBeNull();
  });

  it('returns null for null', () => {
    expect(asNumber(null)).toBeNull();
  });

  it('handles Infinity', () => {
    expect(asNumber(Infinity)).toBeNull();
  });
});

describe('asNumberOrDefault', () => {
  it('returns number for valid value', () => {
    expect(asNumberOrDefault(42)).toBe(42);
  });

  it('returns fallback for invalid', () => {
    expect(asNumberOrDefault('abc')).toBe(0);
  });

  it('uses custom fallback', () => {
    expect(asNumberOrDefault('abc', 99)).toBe(99);
  });
});

describe('asBoolean', () => {
  it('returns true for true', () => {
    expect(asBoolean(true)).toBe(true);
  });

  it('returns false for false', () => {
    expect(asBoolean(false)).toBe(false);
  });

  it('returns fallback for non-boolean', () => {
    expect(asBoolean('true')).toBe(false);
  });

  it('uses custom fallback', () => {
    expect(asBoolean('true', true)).toBe(true);
  });
});
