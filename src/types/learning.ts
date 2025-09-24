export interface Course {
  id: string;
  title: string;
  description: string;
  category: 'ai-ml' | 'frontend' | 'backend' | 'fullstack' | 'devops';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  lessons: Lesson[];
  prerequisites: string[];
  technologies: string[];
  thumbnail: string;
  progress: number;
  enrolled: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  type: 'theory' | 'code' | 'project' | 'quiz';
  content: string;
  codeExample?: CodeExample;
  completed: boolean;
  duration: string;
}

export interface CodeExample {
  language: string;
  code: string;
  explanation: string;
  runnable: boolean;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  courses: string[];
  estimatedTime: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface UserProgress {
  userId: string;
  courseId: string;
  completedLessons: string[];
  currentLesson: string;
  startedAt: Date;
  lastAccessed: Date;
  totalTimeSpent: number;
}

export interface SkillAssessment {
  id: string;
  title: string;
  category: string;
  questions: Question[];
  timeLimit: number;
  passingScore: number;
}

export interface Question {
  id: string;
  question: string;
  type: 'multiple-choice' | 'code' | 'essay';
  options?: string[];
  correctAnswer?: string;
  codeTemplate?: string;
  points: number;
}