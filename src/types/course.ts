export interface Lesson {
  id: string;
  title: string;
  durationMin: number;
  summary: string;
  simulationId?: string;
}

export interface Module {
  id: string;
  chapter: number;
  title: string;
  subtitle: string;
  description: string;
  lessons: Lesson[];
  accent: 'cyan' | 'violet';
}

export interface CourseBlock {
  id: string;
  title: string;
  description: string;
  moduleIds: string[];
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  blocks: CourseBlock[];
  modules: Module[];
}

export interface CourseCatalogEntry {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  accent: 'cyan' | 'violet' | 'amber';
  icon: 'activity' | 'radio';
  moduleCount: number;
  labCount: number;
  status: 'available' | 'coming-soon';
}

export interface CourseCatalog {
  platformName: string;
  tagline: string;
  courses: CourseCatalogEntry[];
}

export interface CourseProgress {
  completedLessons: string[];
  passedQuizzes: string[];
  lastLessonId: string | null;
  earnedCertificates: string[];
}
