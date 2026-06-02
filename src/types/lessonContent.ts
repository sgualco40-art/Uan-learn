export interface TheorySection {
  title: string;
  body: string;
}

export interface LessonVisual {
  id: string;
  title: string;
  caption: string;
  points: string[];
}

export interface LessonContent {
  objectives: string[];
  theory: TheorySection[];
  equations?: string[];
  visual: LessonVisual;
  quiz?: { question: string; answer: string }[];
}
