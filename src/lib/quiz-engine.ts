export type ScoreKey = 'boss-normal' | 'red-flags' | 'boss-toxique' | 'fuyez';

export class QuizEngine {
  static calculateScoreKey(answers: number[]): ScoreKey {
    const total = answers.reduce((s, n) => s + n, 0);
    if (total <= 10) return 'boss-normal';
    if (total <= 20) return 'red-flags';
    if (total <= 30) return 'boss-toxique';
    return 'fuyez';
  }
}
