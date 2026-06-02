import { useEffect, type ReactNode } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { useProgressStore } from '@/stores/progressStore';
import { syncProgressForUser } from '@/lib/progressSync';

export function Providers({ children }: { children: ReactNode }) {
  const init = useAuthStore((s) => s.init);
  const user = useAuthStore((s) => s.user);
  const hydrateFromCloud = useProgressStore((s) => s.hydrateFromCloud);
  useEffect(() => {
    init();
  }, [init]);

  useEffect(() => {
    if (!user) return;

    const local = useProgressStore.getState();
    syncProgressForUser(user.id, { byCourse: local.byCourse }).then((merged) => {
      hydrateFromCloud(merged);
      for (const courseId of Object.keys(merged.byCourse)) {
        useProgressStore.getState().syncEarnedCertificates(courseId);
      }
    });
  }, [user, hydrateFromCloud]);

  return <>{children}</>;
}
