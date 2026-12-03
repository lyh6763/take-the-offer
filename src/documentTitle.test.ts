import { describe, expect, it } from 'vitest';

import { documentTitle } from './documentTitle';

describe('documentTitle', () => {
  it('keeps the existing titles for every screen', () => {
    expect(documentTitle('title')).toBe('TAKE THE OFFER — 면접 리허설 작전');
    expect(documentTitle('infiltrate')).toBe('잠입 | TAKE THE OFFER');
    expect(documentTitle('palace')).toBe('팰리스 조사 | TAKE THE OFFER');
  });

  it('puts the company name in front of the palace detail title', () => {
    expect(documentTitle('palace', '한빛소프트')).toBe('한빛소프트 — 팰리스 조사 | TAKE THE OFFER');
    expect(documentTitle('palace', '  한빛소프트 ')).toBe('한빛소프트 — 팰리스 조사 | TAKE THE OFFER');
  });

  it('ignores a blank name and names on other screens', () => {
    expect(documentTitle('palace', '   ')).toBe('팰리스 조사 | TAKE THE OFFER');
    expect(documentTitle('card', '한빛소프트')).toBe('예고장 | TAKE THE OFFER');
  });
});
