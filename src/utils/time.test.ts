import { describe, expect, it } from 'vitest';
import { formatClockTime, formatDuration } from './time';

describe('formatDuration', () => {
  it('shows hours and minutes for long durations', () => {
    expect(formatDuration(65 * 60_000 + 12_000)).toBe('1h 05m');
  });

  it('shows minutes and seconds under an hour', () => {
    expect(formatDuration(4 * 60_000 + 7_000)).toBe('4m 07s');
  });

  it('shows seconds under a minute', () => {
    expect(formatDuration(42_000)).toBe('42s');
  });

  it('never goes negative', () => {
    expect(formatDuration(-5_000)).toBe('0s');
  });
});

describe('formatClockTime', () => {
  it('formats in the given time zone', () => {
    expect(formatClockTime('2026-01-15T09:30:00Z', 'Australia/Sydney')).toBe('20:30');
  });
});
