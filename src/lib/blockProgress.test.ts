import { describe, expect, it } from 'vitest';
import {
  getBlockLessonIds,
  getBlockProgressPercent,
  getNewlyCompletedBlockIds,
  isBlockComplete,
} from '@/lib/blockProgress';
import { certificateKey } from '@/lib/coursePaths';

const COURSE_ID = 'close-dynamic-systems';

describe('blockProgress', () => {
  it('lists lessons for block-1', () => {
    const ids = getBlockLessonIds(COURSE_ID, 'block-1');
    expect(ids.length).toBeGreaterThan(0);
    expect(ids.some((id) => id.startsWith('ch01'))).toBe(true);
  });

  it('computes percent complete', () => {
    const ids = getBlockLessonIds(COURSE_ID, 'block-1');
    const half = ids.slice(0, Math.ceil(ids.length / 2));
    const pct = getBlockProgressPercent(COURSE_ID, 'block-1', half);
    expect(pct).toBeGreaterThan(0);
    expect(pct).toBeLessThan(100);
  });

  it('detects block complete', () => {
    const ids = getBlockLessonIds(COURSE_ID, 'block-1');
    expect(isBlockComplete(COURSE_ID, 'block-1', ids)).toBe(true);
    expect(isBlockComplete(COURSE_ID, 'block-1', [])).toBe(false);
  });

  it('returns newly completed blocks', () => {
    const ids = getBlockLessonIds(COURSE_ID, 'block-1');
    const newIds = getNewlyCompletedBlockIds(COURSE_ID, ids, []);
    expect(newIds).toContain('block-1');
    expect(
      getNewlyCompletedBlockIds(COURSE_ID, ids, [certificateKey(COURSE_ID, 'block-1')])
    ).toEqual([]);
  });
});
