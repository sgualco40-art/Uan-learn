import type { LessonContent } from '@/types/lessonContent';
import { ch01Lessons } from './ch01';
import { ch02Lessons } from './ch02';
import { ch03Lessons } from './ch03';
import { ch04Lessons } from './ch04';
import { ch05Lessons } from './ch05';
import { ch06Lessons } from './ch06';
import { ch07Lessons } from './ch07';
import { ch08Lessons } from './ch08';
import { ch09Lessons } from './ch09';
import { ch10Lessons } from './ch10';
import { ch11Lessons } from './ch11';
import { ch12Lessons } from './ch12';
import { ch13Lessons } from './ch13';
import { ch14Lessons } from './ch14';
import { ch15Lessons } from './ch15';
import { oppenheimLessons } from './oppenheim';

const allLessons: Record<string, LessonContent> = {
  ...ch01Lessons,
  ...ch02Lessons,
  ...ch03Lessons,
  ...ch04Lessons,
  ...ch05Lessons,
  ...ch06Lessons,
  ...ch07Lessons,
  ...ch08Lessons,
  ...ch09Lessons,
  ...ch10Lessons,
  ...ch11Lessons,
  ...ch12Lessons,
  ...ch13Lessons,
  ...ch14Lessons,
  ...ch15Lessons,
  ...oppenheimLessons,
};

export function getLessonContent(lessonId: string): LessonContent | undefined {
  return allLessons[lessonId];
}
