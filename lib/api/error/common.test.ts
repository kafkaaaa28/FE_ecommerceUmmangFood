import { describe, it, expect } from 'vitest';
import { normalizeApiResponse, getMutationErrorMessage } from './common';

describe('normalizeApiResponse', () => {
  it('returns success for ok response', () => {
    const result = normalizeApiResponse({ ok: true, status: 200, data: { id: '1' } });
    expect(result.type).toBe('success');
    if (result.type === 'success') {
      expect(result.data).toEqual({ id: '1' });
    }
  });

  it('returns unauthenticated for 401', () => {
    const result = normalizeApiResponse({ ok: false, status: 401, data: null });
    expect(result.type).toBe('unauthenticated');
  });

  it('returns account_unavailable for 403 with ACCOUNT_UNAVAILABLE code', () => {
    const result = normalizeApiResponse({
      ok: false,
      status: 403,
      data: { code: 'ACCOUNT_UNAVAILABLE', message: 'Akun dinonaktifkan' },
    });
    expect(result.type).toBe('account_unavailable');
    if (result.type === 'account_unavailable') {
      expect(result.message).toBe('Akun dinonaktifkan');
    }
  });

  it('returns error for non-ok response', () => {
    const result = normalizeApiResponse({ ok: false, status: 400, data: { message: 'Bad request' } });
    expect(result.type).toBe('error');
    if (result.type === 'error') {
      expect(result.message).toBe('Bad request');
      expect(result.status).toBe(400);
    }
  });

  it('uses fallback message if no message in data', () => {
    const result = normalizeApiResponse({ ok: false, status: 500, data: null }, 'Internal error');
    expect(result.type).toBe('error');
    if (result.type === 'error') {
      expect(result.message).toBe('Internal error');
    }
  });
});

describe('getMutationErrorMessage', () => {
  it('returns Error instance message', () => {
    expect(getMutationErrorMessage(new Error('Something wrong'), 'fallback')).toBe('Something wrong');
  });

  it('returns object message', () => {
    expect(getMutationErrorMessage({ message: 'Object error' }, 'fallback')).toBe('Object error');
  });

  it('returns fallback for non-object', () => {
    expect(getMutationErrorMessage(null, 'fallback')).toBe('fallback');
  });

  it('returns fallback for object without message', () => {
    expect(getMutationErrorMessage({ code: 500 }, 'fallback')).toBe('fallback');
  });

  it('returns fallback for string', () => {
    expect(getMutationErrorMessage('just a string', 'fallback')).toBe('fallback');
  });
});
