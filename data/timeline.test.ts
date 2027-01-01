import { describe, expect, it } from 'vitest';
import { describeRange } from '../lib/time/dates';
import { resumeVariants } from './resume';
import { education, employment } from './timeline';

const d = (year: number, month: number, day: number) => ({ year, month, day });
const walmart = employment.find((job) => job.id === 'walmart')!;
const target = employment.find((job) => job.id === 'target')!;

describe('Walmart employment record', () => {
  it('holds the exact confirmed facts', () => {
    expect(walmart).toMatchObject({
      organization: 'Walmart',
      title: 'Digital Personal Shopper (Online Grocery Pickup)',
      location: 'Citrus Heights, CA',
      start: '2024-07-05',
      end: '2026-12-27',
    });
  });
  it('is shown as month and year', () => {
    expect(describeRange(walmart, d(2026, 12, 27)).range).toBe('Jul 2024 – Dec 2026');
  });
  it('has ended, with a duration that never grows', () => {
    for (const today of [d(2026, 12, 27), d(2026, 12, 28), d(2027, 1, 1), d(2028, 2, 29), d(2040, 7, 5)]) {
      expect(describeRange(walmart, today)).toMatchObject({ status: 'ended', live: '2 years, 5 months', stable: 'Jul 2024 – Dec 2026' });
    }
  });
});

describe('employment in general', () => {
  it('leaves the Target record as verified', () => {
    expect(target).toMatchObject({ title: 'Seasonal Fulfillment Expert', start: '2023-11', end: '2024-01' });
    expect(describeRange(target, d(2030, 1, 1)).live).toBe('3 months');
  });
  it('has no ongoing job, and describes past jobs in the past tense', () => {
    for (const job of employment) {
      expect(job.end, job.id).not.toBeNull();
      for (const line of job.highlights ?? []) expect(line.split(' ')[0].replace(',', ''), line).toMatch(/(ed|Kept)$/);
    }
  });
  it('is never called current in a résumé summary', () => {
    for (const v of resumeVariants) expect(v.summary, v.id).not.toMatch(/current(ly)? (work|employ)|at Walmart|working at/i);
  });
});

describe('American River College record', () => {
  const arc = education.find((item) => item.id === 'arc')!;
  it('lists the four Fall 2026 courses', () => {
    expect(arc.coursework!.map((c) => c.slice(0, 8))).toEqual(['CISN 340', 'CISN 341', 'CISN 300', 'CISS 310']);
  });
  it('does not claim they were completed or passed until grades are confirmed', () => {
    expect(JSON.stringify([arc.summary, arc.note, arc.program, arc.coursework])).not.toMatch(/completed|passed|earned/i);
  });
});
