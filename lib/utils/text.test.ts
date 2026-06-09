import { describe, it, expect } from 'vitest';
import { createSlug } from './text';

describe('createSlug', () => {
  it('lowercases and trims', () => {
    expect(createSlug('  Hello World  ')).toBe('hello-world');
  });

  it('replaces spaces with hyphens', () => {
    expect(createSlug('foo bar baz')).toBe('foo-bar-baz');
  });

  it('removes special characters', () => {
    expect(createSlug('Hello! World?')).toBe('hello-world');
  });

  it('handles multiple hyphens', () => {
    expect(createSlug('foo   bar')).toBe('foo-bar');
  });

  it('removes leading/trailing hyphens', () => {
    expect(createSlug('-hello-')).toBe('hello');
  });

  it('handles empty string', () => {
    expect(createSlug('')).toBe('');
  });
});
