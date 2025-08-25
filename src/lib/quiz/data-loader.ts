import { QuizDataSchema, ResultDataSchema, TestimonialsSchema, type QuizData, type ResultData, type Testimonials } from './validation';

export type LoadedQuizBundle = {
  questions: QuizData;
  results: ResultData;
  testimonials: Testimonials;
  localeUsed: string;
  fallbackUsed: boolean;
};

async function fetchJson<T>(path: string): Promise<T> {
  // Use no-store to avoid serving stale JSON from cache after content updates
  const res = await fetch(path, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to fetch ${path}`);
  return res.json() as Promise<T>;
}

export async function loadQuizData(locale: string): Promise<LoadedQuizBundle> {
  const tryLocales = [locale, 'en'];
  let lastError: unknown = null;

  for (let i = 0; i < tryLocales.length; i++) {
    const loc = tryLocales[i];
    try {
      const [q, r, t] = await Promise.all([
        fetchJson(`/data/questions/${loc}.json`),
        fetchJson(`/data/results/${loc}.json`),
        fetchJson(`/data/testimonials/${loc}.json`),
      ]);
      const questions = QuizDataSchema.parse(q);
      const results = ResultDataSchema.parse(r);
      const testimonials = TestimonialsSchema.parse(t);
      return {
        questions,
        results,
        testimonials,
        localeUsed: loc,
        fallbackUsed: loc !== locale,
      };
    } catch (e) {
      lastError = e;
      continue;
    }
  }
  // If all fails
  console.error('Error loading quiz data:', lastError);
  throw new Error('quiz_data_load_failed');
}
