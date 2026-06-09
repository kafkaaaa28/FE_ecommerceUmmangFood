import { describe, it, expect } from 'vitest';
import { isSessionExpired, hasAuthenticatedSession } from './session-auth';

describe('isSessionExpired', () => {
  it('returns true when error is SessionExpired', () => {
    expect(isSessionExpired({ user: { name: 'A' }, expires: 'x', error: 'SessionExpired' })).toBe(true);
  });

  it('returns false when no error', () => {
    expect(isSessionExpired({ user: { name: 'A' }, expires: 'x' })).toBe(false);
  });

  it('returns false when error is different', () => {
    expect(isSessionExpired({ user: { name: 'A' }, expires: 'x', error: 'OtherError' })).toBe(false);
  });

  it('returns false for null', () => {
    expect(isSessionExpired(null)).toBe(false);
  });

  it('returns false for undefined', () => {
    expect(isSessionExpired(undefined)).toBe(false);
  });
});

describe('hasAuthenticatedSession', () => {
  it('returns true for valid authenticated session', () => {
    expect(hasAuthenticatedSession({
      session: { user: { name: 'A' }, expires: 'x' },
      status: 'authenticated',
    })).toBe(true);
  });

  it('returns false for loading status', () => {
    expect(hasAuthenticatedSession({
      session: null,
      status: 'loading',
    })).toBe(false);
  });

  it('returns false for unauthenticated', () => {
    expect(hasAuthenticatedSession({
      session: null,
      status: 'unauthenticated',
    })).toBe(false);
  });

  it('returns false for expired session', () => {
    expect(hasAuthenticatedSession({
      session: { user: { name: 'A' }, expires: 'x', error: 'SessionExpired' },
      status: 'authenticated',
    })).toBe(false);
  });

  it('returns false when session user is null', () => {
    expect(hasAuthenticatedSession({
      session: { user: null, expires: 'x' },
      status: 'authenticated',
    })).toBe(false);
  });
});
