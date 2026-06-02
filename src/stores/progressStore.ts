import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CourseProgress } from '@/types/course';
import {
  type ProgressPayload,
  getCourseProgress,
  migrateLegacyProgress,
  pushRemoteProgress,
} from '@/lib/progressSync';
import { getNewlyCompletedBlockIds } from '@/lib/blockProgress';
import { certificateKey } from '@/lib/coursePaths';
import { useAuthStore } from '@/stores/authStore';

interface PendingCertificate {
  courseId: string;
  blockId: string;
}

interface ProgressState extends ProgressPayload {
  pendingCertificate: PendingCertificate | null;
  getCourseState: (courseId: string) => CourseProgress;
  quizPassed: (courseId: string, lessonId: string) => boolean;
  canCompleteLesson: (courseId: string, lessonId: string, hasQuiz: boolean) => boolean;
  passQuiz: (courseId: string, lessonId: string) => void;
  completeLesson: (courseId: string, lessonId: string) => void;
  setLastLesson: (courseId: string, lessonId: string) => void;
  getProgressPercent: (courseId: string, lessonIds: string[]) => number;
  hydrateFromCloud: (data: ProgressPayload) => void;
  clearPendingCertificate: () => void;
  syncEarnedCertificates: (courseId: string) => void;
}

async function syncIfLoggedIn(state: ProgressPayload) {
  const user = useAuthStore.getState().user;
  if (!user) return;
  await pushRemoteProgress(user.id, state);
}

function patchCourse(
  byCourse: Record<string, CourseProgress>,
  courseId: string,
  patch: Partial<CourseProgress>
): Record<string, CourseProgress> {
  const current = getCourseProgress({ byCourse }, courseId);
  return {
    ...byCourse,
    [courseId]: { ...current, ...patch },
  };
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      byCourse: {},
      pendingCertificate: null,

      getCourseState: (courseId) => getCourseProgress({ byCourse: get().byCourse }, courseId),

      quizPassed: (courseId, lessonId) =>
        get().getCourseState(courseId).passedQuizzes.includes(lessonId),

      canCompleteLesson: (courseId, lessonId, hasQuiz) => {
        if (!hasQuiz) return true;
        return get().quizPassed(courseId, lessonId);
      },

      passQuiz: (courseId, lessonId) => {
        set((s) => {
          const cp = getCourseProgress({ byCourse: s.byCourse }, courseId);
          const passedQuizzes = cp.passedQuizzes.includes(lessonId)
            ? cp.passedQuizzes
            : [...cp.passedQuizzes, lessonId];
          const byCourse = patchCourse(s.byCourse, courseId, { passedQuizzes });
          void syncIfLoggedIn({ byCourse });
          return { byCourse };
        });
      },

      completeLesson: (courseId, lessonId) => {
        set((s) => {
          const cp = getCourseProgress({ byCourse: s.byCourse }, courseId);
          const completedLessons = cp.completedLessons.includes(lessonId)
            ? cp.completedLessons
            : [...cp.completedLessons, lessonId];
          const newBlocks = getNewlyCompletedBlockIds(
            courseId,
            completedLessons,
            cp.earnedCertificates
          );
          const earnedCertificates =
            newBlocks.length > 0
              ? [
                  ...cp.earnedCertificates,
                  ...newBlocks.map((b) => certificateKey(courseId, b)),
                ]
              : cp.earnedCertificates;
          const byCourse = patchCourse(s.byCourse, courseId, {
            completedLessons,
            lastLessonId: lessonId,
            earnedCertificates,
          });
          void syncIfLoggedIn({ byCourse });
          return {
            byCourse,
            pendingCertificate: newBlocks[0]
              ? { courseId, blockId: newBlocks[0] }
              : s.pendingCertificate,
          };
        });
      },

      syncEarnedCertificates: (courseId) => {
        set((s) => {
          const cp = getCourseProgress({ byCourse: s.byCourse }, courseId);
          const newBlocks = getNewlyCompletedBlockIds(
            courseId,
            cp.completedLessons,
            cp.earnedCertificates
          );
          if (newBlocks.length === 0) return s;
          const earnedCertificates = [
            ...cp.earnedCertificates,
            ...newBlocks.map((b) => certificateKey(courseId, b)),
          ];
          const byCourse = patchCourse(s.byCourse, courseId, { earnedCertificates });
          void syncIfLoggedIn({ byCourse });
          return {
            byCourse,
            pendingCertificate: { courseId, blockId: newBlocks[0] },
          };
        });
      },

      clearPendingCertificate: () => set({ pendingCertificate: null }),

      setLastLesson: (courseId, lessonId) => {
        set((s) => {
          const byCourse = patchCourse(s.byCourse, courseId, { lastLessonId: lessonId });
          void syncIfLoggedIn({ byCourse });
          return { byCourse };
        });
      },

      hydrateFromCloud: (data) =>
        set({
          byCourse: data.byCourse,
          pendingCertificate: null,
        }),

      getProgressPercent: (courseId, lessonIds) => {
        const { completedLessons } = get().getCourseState(courseId);
        if (lessonIds.length === 0) return 0;
        const done = lessonIds.filter((id) => completedLessons.includes(id)).length;
        return Math.round((done / lessonIds.length) * 100);
      },
    }),
    {
      name: 'uanlearn-progress',
      partialize: (s) => ({ byCourse: s.byCourse }),
      migrate: (persisted) => migrateLegacyProgress(persisted),
      version: 2,
    }
  )
);

/** Migra también desde clave antigua dynalearn-progress en el primer acceso. */
if (typeof window !== 'undefined') {
  const legacy = localStorage.getItem('dynalearn-progress');
  const current = localStorage.getItem('uanlearn-progress');
  if (legacy && !current) {
    try {
      const parsed = JSON.parse(legacy);
      const migrated = migrateLegacyProgress(parsed);
      localStorage.setItem(
        'uanlearn-progress',
        JSON.stringify({ state: { byCourse: migrated.byCourse }, version: 2 })
      );
    } catch {
      /* ignore */
    }
  }
}
