export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'algorithms' | 'data-structures' | 'ai-ml' | 'web-dev' | 'backend';
  language: string;
  starterCode: string;
  solution: string;
  testCases: TestCase[];
  hints: string[];
  completed: boolean;
  attempts: number;
  timeSpent: number;
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  technologies: string[];
  estimatedTime: string;
  steps: ProjectStep[];
  completed: boolean;
  progress: number;
}

export interface ProjectStep {
  id: string;
  title: string;
  description: string;
  code?: string;
  completed: boolean;
}

export interface AIModel {
  id: string;
  name: string;
  description: string;
  type: 'classification' | 'regression' | 'nlp' | 'computer-vision' | 'generative';
  framework: 'tensorflow' | 'pytorch' | 'huggingface' | 'custom';
  parameters: ModelParameter[];
  trainingData?: string;
  accuracy?: number;
  status: 'training' | 'ready' | 'deployed' | 'failed';
}

export interface ModelParameter {
  name: string;
  type: 'number' | 'string' | 'boolean' | 'select';
  value: any;
  options?: string[];
  min?: number;
  max?: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'learning' | 'coding' | 'projects' | 'community' | 'streak';
  requirement: string;
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  unlockedAt?: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface CommunityPost {
  id: string;
  author: {
    id: string;
    name: string;
    avatar: string;
    level: number;
    title: string;
  };
  title: string;
  content: string;
  category: 'question' | 'showcase' | 'discussion' | 'tutorial';
  tags: string[];
  likes: number;
  replies: number;
  createdAt: Date;
  liked: boolean;
}

export interface UserSettings {
  profile: {
    name: string;
    email: string;
    avatar: string;
    bio: string;
    location: string;
    website: string;
  };
  preferences: {
    theme: 'light' | 'dark' | 'system';
    language: string;
    notifications: {
      email: boolean;
      push: boolean;
      courseUpdates: boolean;
      achievements: boolean;
      community: boolean;
    };
    privacy: {
      profileVisible: boolean;
      progressVisible: boolean;
      achievementsVisible: boolean;
    };
  };
  learning: {
    dailyGoal: number;
    preferredLanguages: string[];
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    focusAreas: string[];
  };
}