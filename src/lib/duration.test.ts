import { describe, expect, it } from 'vitest';

import { formatSpokenDuration } from './duration';

describe('formatSpokenDuration', () => {
  it('reads seconds only when under a minute', () => {
    expect(formatSpokenDuration(0)).toBe('0초');
    expect(formatSpokenDuration(45)).toBe('45초');
  });

  it('reads minutes and seconds, dropping zero seconds', () => {
    expect(formatSpokenDuration(60)).toBe('1분');
    expect(formatSpokenDuration(72)).toBe('1분 12초');
    expect(formatSpokenDuration(600)).toBe('10분');
  });

  it('drops fractions like the on-screen clock and never goes negative', () => {
    expect(formatSpokenDuration(72.9)).toBe('1분 12초');
    expect(formatSpokenDuration(59.99)).toBe('59초');
    expect(formatSpokenDuration(-3)).toBe('0초');
  });
});
