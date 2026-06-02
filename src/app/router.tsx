import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from '@/layouts/AppShell';
import { Landing } from '@/pages/Landing';
import { Dashboard } from '@/pages/Dashboard';
import { CoursesCatalog } from '@/pages/Courses/CoursesCatalog';
import { CourseOverview } from '@/pages/Courses/CourseOverview';
import { ModulePage } from '@/pages/Courses/ModulePage';
import { SimLabPage } from '@/pages/SimLab/SimLabPage';
import { LessonPage } from '@/pages/Lesson/LessonPage';
import { LoginPage } from '@/pages/Auth/LoginPage';
import { InstructorPage } from '@/pages/Instructor/InstructorPage';
import { ProfilePage } from '@/pages/Profile/ProfilePage';
import { CertificatePage } from '@/pages/Certificate/CertificatePage';
import { LabsHubPage } from '@/pages/Labs/LabsHubPage';
import {
  LegacyCertificateRedirect,
  LegacyCourseRedirect,
  LegacyLessonRedirect,
  LegacyModuleRedirect,
} from '@/app/legacyRedirects';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Landing /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'perfil', element: <ProfilePage /> },
      { path: 'docente', element: <InstructorPage /> },
      { path: 'cursos', element: <CoursesCatalog /> },
      { path: 'cursos/:courseId', element: <CourseOverview /> },
      { path: 'cursos/:courseId/:moduleId', element: <ModulePage /> },
      { path: 'cursos/:courseId/:moduleId/leccion/:lessonId', element: <LessonPage /> },
      { path: 'cursos/:courseId/certificado/:blockId', element: <CertificatePage /> },
      { path: 'labs', element: <LabsHubPage /> },
      { path: 'lab/:simId', element: <SimLabPage /> },
      { path: 'curso', element: <LegacyCourseRedirect /> },
      { path: 'curso/:moduleId', element: <LegacyModuleRedirect /> },
      { path: 'curso/:moduleId/leccion/:lessonId', element: <LegacyLessonRedirect /> },
      { path: 'certificado/:blockId', element: <LegacyCertificateRedirect /> },
    ],
  },
]);
