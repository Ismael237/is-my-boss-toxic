import { z } from 'zod';

export const QuestionOptionSchema = z.object({
  text: z.string().min(5),
  score: z.number().min(0).max(4),
  severity: z.enum(['healthy', 'acceptable', 'warning', 'toxic', 'extreme'])
});

export const QuestionSchema = z.object({
  id: z.string(),
  category: z.enum(['communication', 'controle', 'respect', 'equite']),
  question: z.string().min(10),
  options: z.array(QuestionOptionSchema).length(5)
});

export const QuizDataSchema = z.object({
  metadata: z.object({
    version: z.string(),
    totalQuestions: z.number(),
    categories: z.array(z.string()),
    lastUpdated: z.string()
  }),
  categories: z.record(z.string(), z.object({
    name: z.string(),
    description: z.string(),
    weight: z.number(),
    icon: z.string()
  })),
  questions: z.array(QuestionSchema)
});

export const ResultInfoSchema = z.object({
  range: z.string(),
  title: z.string(),
  subtitle: z.string(),
  description: z.string(),
  advice: z.string(),
  gif: z.string(),
  shareText: z.string()
});

export const ResultDataSchema = z.object({
  results: z.object({
    'boss-normal': ResultInfoSchema,
    'red-flags': ResultInfoSchema,
    'boss-toxique': ResultInfoSchema,
    'fuyez': ResultInfoSchema,
  }),
  funFacts: z.array(z.string())
});

export const TestimonialsSchema = z.array(z.object({
  score: z.string(),
  text: z.string(),
  author: z.string()
}));

export type QuizData = z.infer<typeof QuizDataSchema>;
export type ResultData = z.infer<typeof ResultDataSchema>;
export type Testimonials = z.infer<typeof TestimonialsSchema>;
