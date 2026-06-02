import { sigCh01Lessons } from './sig-ch01';
import { sigCh02Lessons } from './sig-ch02';
import { sigCh03Lessons } from './sig-ch03';
import { sigCh04Lessons } from './sig-ch04';
import { sigCh05Lessons } from './sig-ch05';
import { sigCh06Lessons } from './sig-ch06';
import { sigCh07Lessons } from './sig-ch07';
import { sigCh08Lessons } from './sig-ch08';
import { sigCh09Lessons } from './sig-ch09';
import { sigCh10Lessons } from './sig-ch10';
import { sigCh11Lessons } from './sig-ch11';

export const oppenheimLessons: Record<string, import('@/types/lessonContent').LessonContent> = {
  ...sigCh01Lessons,
  ...sigCh02Lessons,
  ...sigCh03Lessons,
  ...sigCh04Lessons,
  ...sigCh05Lessons,
  ...sigCh06Lessons,
  ...sigCh07Lessons,
  ...sigCh08Lessons,
  ...sigCh09Lessons,
  ...sigCh10Lessons,
  ...sigCh11Lessons,
};
