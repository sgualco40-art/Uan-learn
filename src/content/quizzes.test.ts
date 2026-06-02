import { describe, expect, it } from 'vitest';
import { getLessonQuizzes } from '@/content/quizzes';

describe('getLessonQuizzes', () => {
  it('returns three questions for lessons with base quiz', () => {
    const q = getLessonQuizzes('ch01-l1');
    expect(q.length).toBe(3);
    expect(q[0].id).toBe('q1');
    expect(q[1].id).toBe('ch01-l1-q2');
  });

  it('returns empty for unknown lesson', () => {
    expect(getLessonQuizzes('unknown-lesson')).toEqual([]);
  });

  it('returns three Oppenheim questions for sig lessons', () => {
    const q = getLessonQuizzes('sig-ch02-l1');
    expect(q.length).toBe(3);
    expect(q[0].question).toContain('convolución');
  });
});
