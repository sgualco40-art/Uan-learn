import catalogJson from '@/content/catalog.json';
import closeCourseJson from '@/content/course.json';
import oppenheimCourseJson from '@/content/courses/oppenheim-signals.json';
import type { Course, Module, Lesson } from '@/types/course';
import type { CourseCatalog, CourseCatalogEntry } from '@/types/course';
import { certificateKey } from '@/lib/coursePaths';

const coursesById: Record<string, Course> = {
  'close-dynamic-systems': closeCourseJson as Course,
  'oppenheim-signals': oppenheimCourseJson as Course,
};

export const catalog = catalogJson as CourseCatalog;

/** Curso por defecto (compatibilidad). */
export const DEFAULT_COURSE_ID = 'close-dynamic-systems';

export function getCourse(courseId: string): Course | undefined {
  return coursesById[courseId];
}

export function getCatalogEntry(courseId: string): CourseCatalogEntry | undefined {
  return catalog.courses.find((c) => c.id === courseId);
}

export function getAllCourses(): CourseCatalogEntry[] {
  return catalog.courses;
}

export function getModule(courseId: string, moduleId: string): Module | undefined {
  return getCourse(courseId)?.modules.find((m) => m.id === moduleId);
}

export function getLesson(
  courseId: string,
  moduleId: string,
  lessonId: string
): Lesson | undefined {
  const mod = getModule(courseId, moduleId);
  return mod?.lessons.find((l) => l.id === lessonId);
}

export function getAllLessonIds(courseId: string): string[] {
  const course = getCourse(courseId);
  if (!course) return [];
  return course.modules.flatMap((m) => m.lessons.map((l) => l.id));
}

export function getTotalLessonCount(): number {
  return catalog.courses.reduce((sum, c) => {
    const course = getCourse(c.id);
    if (!course) return sum;
    return sum + course.modules.reduce((a, m) => a + m.lessons.length, 0);
  }, 0);
}

export interface ContinueTarget {
  courseId: string;
  module: Module;
  lesson: Lesson;
}

export function getContinueTarget(
  courseId: string,
  progress: {
    lastLessonId: string | null;
    completedLessons: string[];
  }
): ContinueTarget | null {
  const course = getCourse(courseId);
  if (!course) return null;

  if (progress.lastLessonId) {
    for (const mod of course.modules) {
      const lesson = mod.lessons.find((l) => l.id === progress.lastLessonId);
      if (lesson) return { courseId, module: mod, lesson };
    }
  }

  for (const mod of course.modules) {
    for (const lesson of mod.lessons) {
      if (!progress.completedLessons.includes(lesson.id)) {
        return { courseId, module: mod, lesson };
      }
    }
  }

  const first = course.modules[0];
  if (first?.lessons[0]) {
    return { courseId, module: first, lesson: first.lessons[0] };
  }
  return null;
}

export function getOverallProgress(
  courseId: string,
  completedLessons: string[]
): number {
  const ids = getAllLessonIds(courseId);
  if (ids.length === 0) return 0;
  const done = ids.filter((id) => completedLessons.includes(id)).length;
  return Math.round((done / ids.length) * 100);
}

export function isCertificateEarned(
  earnedCertificates: string[],
  courseId: string,
  blockId: string
): boolean {
  return (
    earnedCertificates.includes(certificateKey(courseId, blockId)) ||
    (courseId === DEFAULT_COURSE_ID && earnedCertificates.includes(blockId))
  );
}

/** @deprecated Usar getCourse(courseId) */
export const course = coursesById[DEFAULT_COURSE_ID];
