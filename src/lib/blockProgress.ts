import { getCourse } from '@/lib/courseData';
import { certificateKey } from '@/lib/coursePaths';

export function getBlockLessonIds(courseId: string, blockId: string): string[] {
  const course = getCourse(courseId);
  const block = course?.blocks.find((b) => b.id === blockId);
  if (!block || !course) return [];
  const ids: string[] = [];
  for (const moduleId of block.moduleIds) {
    const mod = course.modules.find((m) => m.id === moduleId);
    if (mod) ids.push(...mod.lessons.map((l) => l.id));
  }
  return ids;
}

export function getBlockProgressPercent(
  courseId: string,
  blockId: string,
  completedLessons: string[]
): number {
  const ids = getBlockLessonIds(courseId, blockId);
  if (ids.length === 0) return 0;
  const done = ids.filter((id) => completedLessons.includes(id)).length;
  return Math.round((done / ids.length) * 100);
}

export function isBlockComplete(
  courseId: string,
  blockId: string,
  completedLessons: string[]
): boolean {
  const ids = getBlockLessonIds(courseId, blockId);
  return ids.length > 0 && ids.every((id) => completedLessons.includes(id));
}

export function getNewlyCompletedBlockIds(
  courseId: string,
  completedLessons: string[],
  earnedCertificates: string[]
): string[] {
  const course = getCourse(courseId);
  if (!course) return [];
  return course.blocks
    .filter(
      (b) =>
        isBlockComplete(courseId, b.id, completedLessons) &&
        !earnedCertificates.includes(certificateKey(courseId, b.id))
    )
    .map((b) => b.id);
}
