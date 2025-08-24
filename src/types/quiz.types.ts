export interface Testimonial {
  score: string;
  text: string;
  author: string;
}

export interface QuestionOption {
  text: string;
  score: number;
  severity: 'healthy' | 'acceptable' | 'warning' | 'toxic' | 'extreme';
}

export interface Question {
  id: string;
  category: 'communication' | 'controle' | 'respect' | 'equite';
  question: string;
  options: QuestionOption[]; // length 5
}

export interface CategoriesRecord {
  [key: string]: {
    name: string;
    description: string;
    weight: number;
    icon: string;
  };
}

export interface QuizData {
  metadata: {
    version: string;
    totalQuestions: number;
    categories: string[];
    lastUpdated: string;
  };
  categories: CategoriesRecord;
  questions: Question[];
}

export interface ResultInfo {
  range: string;
  title: string;
  subtitle: string;
  description: string;
  advice: string;
  gif: string;
  shareText: string;
}

export interface ResultData {
  results: Record<'boss-normal' | 'red-flags' | 'boss-toxique' | 'fuyez', ResultInfo>;
  funFacts: string[];
}
