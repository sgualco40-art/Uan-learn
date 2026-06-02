import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { CourseProgress } from '@/types/course';
import { DEFAULT_COURSE_ID } from '@/lib/courseData';
import { certificateKey } from '@/lib/coursePaths';
import { EMPTY_COURSE_PROGRESS } from '@/lib/progressConstants';

export interface ProgressPayload {
  byCourse: Record<string, CourseProgress>;
}

export function getCourseProgress(
  payload: ProgressPayload,
  courseId: string
): CourseProgress {
  return payload.byCourse[courseId] ?? EMPTY_COURSE_PROGRESS;
}

/** Migra progreso plano v1 (una sola materia) al formato multi-curso. */
export function migrateLegacyProgress(raw: unknown): ProgressPayload {
  if (!raw || typeof raw !== 'object') {
    return { byCourse: {} };
  }

  const state = ((raw as { state?: Record<string, unknown> }).state ?? raw) as Record<
    string,
    unknown
  >;
  const byCourse = state.byCourse as Record<string, CourseProgress> | undefined;

  if (byCourse && typeof byCourse === 'object') {
    return { byCourse };
  }

  const completedLessons = (state.completedLessons as string[]) ?? [];
  const passedQuizzes = (state.passedQuizzes as string[]) ?? [];
  const lastLessonId = (state.lastLessonId as string | null) ?? null;
  const earnedRaw = (state.earnedCertificates as string[]) ?? [];

  const earnedCertificates = earnedRaw.map((cert) =>
    cert.includes('::') ? cert : certificateKey(DEFAULT_COURSE_ID, cert)
  );

  if (
    completedLessons.length === 0 &&
    passedQuizzes.length === 0 &&
    !lastLessonId &&
    earnedCertificates.length === 0
  ) {
    return { byCourse: {} };
  }

  return {
    byCourse: {
      [DEFAULT_COURSE_ID]: {
        completedLessons,
        passedQuizzes,
        lastLessonId,
        earnedCertificates,
      },
    },
  };
}

export async function fetchRemoteProgress(userId: string): Promise<ProgressPayload | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('user_progress')
    .select('completed_lessons, passed_quizzes, last_lesson_id, earned_certificates, courses_progress')
    .eq('user_id', userId)
    .maybeSingle();

  if (error || !data) return null;

  const json = data.courses_progress as Record<string, CourseProgress> | null;
  if (json && Object.keys(json).length > 0) {
    return { byCourse: json };
  }

  return migrateLegacyProgress({
    completedLessons: data.completed_lessons ?? [],
    passedQuizzes: data.passed_quizzes ?? [],
    lastLessonId: data.last_lesson_id ?? null,
    earnedCertificates: data.earned_certificates ?? [],
  });
}

export async function pushRemoteProgress(userId: string, payload: ProgressPayload): Promise<void> {
  if (!supabase) return;

  const primary = getCourseProgress(payload, DEFAULT_COURSE_ID);

  await supabase.from('user_progress').upsert({
    user_id: userId,
    completed_lessons: primary.completedLessons,
    passed_quizzes: primary.passedQuizzes,
    last_lesson_id: primary.lastLessonId,
    earned_certificates: primary.earnedCertificates,
    courses_progress: payload.byCourse,
    updated_at: new Date().toISOString(),
  });
}

export function mergeProgress(local: ProgressPayload, remote: ProgressPayload): ProgressPayload {
  const courseIds = new Set([
    ...Object.keys(local.byCourse),
    ...Object.keys(remote.byCourse),
  ]);
  const byCourse: Record<string, CourseProgress> = {};

  for (const courseId of courseIds) {
    const l = getCourseProgress(local, courseId);
    const r = getCourseProgress(remote, courseId);
    byCourse[courseId] = {
      completedLessons: [...new Set([...l.completedLessons, ...r.completedLessons])],
      passedQuizzes: [...new Set([...l.passedQuizzes, ...r.passedQuizzes])],
      lastLessonId: r.lastLessonId ?? l.lastLessonId,
      earnedCertificates: [...new Set([...l.earnedCertificates, ...r.earnedCertificates])],
    };
  }

  return { byCourse };
}

export async function syncProgressForUser(
  userId: string,
  local: ProgressPayload
): Promise<ProgressPayload> {
  if (!isSupabaseConfigured) return local;

  const remote = await fetchRemoteProgress(userId);
  const merged = remote ? mergeProgress(local, remote) : local;
  await pushRemoteProgress(userId, merged);
  return merged;
}
