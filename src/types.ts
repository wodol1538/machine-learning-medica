export interface Module {
  id: string;
  title: string;
  description: string;
  category: 'foundations' | 'statistics' | 'ml-core' | 'medical';
  content: string;
  icon: string;
  quiz?: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface UserProgress {
  completedModules: string[];
  quizScores: Record<string, number>;
}
