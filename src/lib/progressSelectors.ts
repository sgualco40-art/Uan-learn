import type { CourseProgress } from '@/types/course';
import { EMPTY_COURSE_PROGRESS, EMPTY_PROGRESS_LIST } from '@/lib/progressConstants';
import type { ProgressPayload } from '@/lib/progressSync';

type ProgressSlice = ProgressPayload;

export function courseProgressFromSlice(
  slice: ProgressSlice,
  courseId: string
): CourseProgress {
  return slice.byCourse[courseId] ?? EMPTY_COURSE_PROGRESS;
}

export const selectCourseProgress =
  (courseId: string) =>
  (s: ProgressSlice): CourseProgress =>
    courseProgressFromSlice(s, courseId);

export const selectCompletedLessons =
  (courseId: string) =>
  (s: ProgressSlice): string[] =>
    s.byCourse[courseId]?.completedLessons ?? EMPTY_PROGRESS_LIST;

export const selectEarnedCertificates =
  (courseId: string) =>
  (s: ProgressSlice): string[] =>
    s.byCourse[courseId]?.earnedCertificates ?? EMPTY_PROGRESS_LIST;

export const selectLessonCompleted =
  (courseId: string, lessonId: string) =>
  (s: ProgressSlice): boolean =>
    (s.byCourse[courseId]?.completedLessons ?? EMPTY_PROGRESS_LIST).includes(lessonId);
