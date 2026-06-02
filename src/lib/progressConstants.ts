import type { CourseProgress } from '@/types/course';

/** Referencias estables para evitar bucles infinitos en selectores de Zustand. */
export const EMPTY_PROGRESS_LIST: string[] = [];

export const EMPTY_COURSE_PROGRESS: CourseProgress = {
  completedLessons: EMPTY_PROGRESS_LIST,
  passedQuizzes: EMPTY_PROGRESS_LIST,
  lastLessonId: null,
  earnedCertificates: EMPTY_PROGRESS_LIST,
};
