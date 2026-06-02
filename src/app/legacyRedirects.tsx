import { Navigate, useParams } from 'react-router-dom';
import { DEFAULT_COURSE_ID } from '@/lib/courseData';

export function LegacyCourseRedirect() {
  return <Navigate to={`/cursos/${DEFAULT_COURSE_ID}`} replace />;
}

export function LegacyModuleRedirect() {
  const { moduleId } = useParams<{ moduleId: string }>();
  return <Navigate to={`/cursos/${DEFAULT_COURSE_ID}/${moduleId ?? ''}`} replace />;
}

export function LegacyLessonRedirect() {
  const { moduleId, lessonId } = useParams<{ moduleId: string; lessonId: string }>();
  return (
    <Navigate
      to={`/cursos/${DEFAULT_COURSE_ID}/${moduleId ?? ''}/leccion/${lessonId ?? ''}`}
      replace
    />
  );
}

export function LegacyCertificateRedirect() {
  const { blockId } = useParams<{ blockId: string }>();
  return (
    <Navigate
      to={`/cursos/${DEFAULT_COURSE_ID}/certificado/${blockId ?? ''}`}
      replace
    />
  );
}
