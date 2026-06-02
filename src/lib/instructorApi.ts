import { supabase } from '@/lib/supabase';
import type { ProgressPayload } from '@/lib/progressSync';
import { fetchMyProfile } from '@/lib/profiles';
import { getTotalLessonCount } from '@/lib/courseData';
import { migrateLegacyProgress } from '@/lib/progressSync';

export interface StudentRow {
  user_id: string;
  email: string;
  full_name: string;
  completedLessons: number;
  passedQuizzes: number;
  lastLessonId: string | null;
  updatedAt: string | null;
  progressPercent: number;
}

export async function canAccessInstructorPanel(userId: string): Promise<boolean> {
  const profile = await fetchMyProfile(userId);
  return profile?.role === 'instructor';
}

function countCompleted(payload: ProgressPayload): number {
  return Object.values(payload.byCourse).reduce(
    (sum, cp) => sum + cp.completedLessons.length,
    0
  );
}

export async function fetchAllStudentsProgress(): Promise<{
  rows: StudentRow[];
  error: string | null;
}> {
  if (!supabase) return { rows: [], error: 'Supabase no configurado' };

  const [{ data: progress, error: pErr }, { data: profiles, error: profErr }] =
    await Promise.all([
      supabase
        .from('user_progress')
        .select('*')
        .order('updated_at', { ascending: false }),
      supabase.from('profiles').select('user_id, email, full_name, role').eq('role', 'student'),
    ]);

  if (pErr) return { rows: [], error: pErr.message };
  if (profErr) return { rows: [], error: profErr.message };

  const total = getTotalLessonCount();
  const profileMap = new Map((profiles ?? []).map((p) => [p.user_id, p]));

  const rows: StudentRow[] = (progress ?? []).map((row) => {
    const prof = profileMap.get(row.user_id);
    let payload: ProgressPayload;
    const json = row.courses_progress as Record<string, unknown> | null;
    if (json && Object.keys(json).length > 0) {
      payload = { byCourse: json as ProgressPayload['byCourse'] };
    } else {
      payload = migrateLegacyProgress({
        completedLessons: row.completed_lessons ?? [],
        passedQuizzes: row.passed_quizzes ?? [],
        lastLessonId: row.last_lesson_id ?? null,
        earnedCertificates: row.earned_certificates ?? [],
      });
    }
    const completed = countCompleted(payload);
    const passed = Object.values(payload.byCourse).reduce(
      (s, cp) => s + cp.passedQuizzes.length,
      0
    );
    const pct = total ? Math.round((completed / total) * 100) : 0;
    return {
      user_id: row.user_id,
      email: prof?.email ?? '(sin perfil)',
      full_name: prof?.full_name ?? '',
      completedLessons: completed,
      passedQuizzes: passed,
      lastLessonId: row.last_lesson_id,
      updatedAt: row.updated_at,
      progressPercent: pct,
    };
  });

  return { rows, error: null };
}

export function exportStudentsCsv(rows: StudentRow[]): string {
  const header = 'email,nombre,progreso_pct,lecciones_completadas,quizzes_aprobados,ultima_leccion';
  const lines = rows.map((r) =>
    [
      r.email,
      r.full_name,
      r.progressPercent,
      r.completedLessons,
      r.passedQuizzes,
      r.lastLessonId ?? '',
    ].join(',')
  );
  return [header, ...lines].join('\n');
}

export type { ProgressPayload };
