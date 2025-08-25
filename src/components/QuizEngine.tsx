"use client";
import React, { useEffect, useMemo, useState } from 'react';
import type { QuestionOption } from '../types/quiz.types';
import type { QuizData, ResultData, Testimonials } from '../lib/quiz/validation';
import { loadQuizData } from '../lib/quiz/data-loader';
import { QuizCard } from './QuizCard';
import { Button } from './ui/button';
import { QuizEngine as Engine } from '../lib/quiz-engine';
import Link from 'next/link';
import { AdBanner } from './AdBanner';

function usePersistedState<T>(key: string, initial: T) {
  const [state, setState] = useState<T>(() => {
    if (typeof window === 'undefined') return initial;
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : initial;
  });
  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);
  return [state, setState] as const;
}

export function QuizEngine({ locale }: { locale: string }) {
  const [bundle, setBundle] = useState<{
    questions: QuizData | null;
    results: ResultData | null;
    testimonials: Testimonials | null;
    fallbackUsed: boolean;
    localeUsed: string | null;
  }>({ questions: null, results: null, testimonials: null, fallbackUsed: false, localeUsed: null });
  const [current, setCurrent] = usePersistedState<number>(`quiz:${locale}:current`, 0);
  const [answers, setAnswers] = usePersistedState<number[]>(`quiz:${locale}:answers`, []);
  const [resumePrompted, setResumePrompted] = useState(false);

  useEffect(() => {
    let mounted = true;
    loadQuizData(locale)
      .then((b) => {
        if (!mounted) return;
        setBundle({ questions: b.questions, results: b.results, testimonials: b.testimonials, fallbackUsed: b.fallbackUsed, localeUsed: b.localeUsed });
        // If there is existing progress and not yet prompted
        if (!resumePrompted && (answers.length > 0 || current > 0)) {
          setResumePrompted(true);
        }
      })
      .catch(() => {
        // Could show a global error state
      });
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  const total = bundle.questions?.questions.length ?? 0;
  const hasCompleted = useMemo(() => answers.length === total && total > 0, [answers.length, total]);

  // Ensure indices and answers align with the loaded total (e.g., after content updates)
  useEffect(() => {
    if (total <= 0) return;
    if (current >= total) {
      setCurrent(Math.max(0, total - 1));
    }
    if (answers.length > total) {
      setAnswers((prev) => prev.slice(0, total));
    }
  }, [total, current, answers.length, setAnswers, setCurrent]);

  function onSelect(option: QuestionOption) {
    const next = [...answers];
    next[current] = option.score;
    setAnswers(next);
    if (current + 1 < total) setCurrent(current + 1);
  }

  function restart() {
    setAnswers([]);
    setCurrent(0);
    setResumePrompted(false);
  }

  if (!bundle.questions || !bundle.results) {
    return (
      <div className="h-40 flex flex-col items-center justify-center gap-3 text-center">
        <div className="h-6 w-6 rounded-full border-2 border-muted-foreground/30 border-t-primary animate-spin" aria-hidden />
        <p className="text-sm text-muted-foreground">Chargement…</p>
      </div>
    );
  }

  // minimal non-blocking notice will render below if needed

  if (resumePrompted) {
    return (
      <div className="min-h-40 flex flex-col items-center justify-center gap-3 text-center">
        <p className="text-sm">Reprendre votre quiz ?</p>
        <div className="flex gap-2">
          <Button onClick={() => setResumePrompted(false)} className="cursor-pointer">Continuer</Button>
          <Button variant="outline" onClick={restart} className="cursor-pointer">Recommencer</Button>
        </div>
      </div>
    );
  }

  if (hasCompleted) {
    const scoreKey = Engine.calculateScoreKey(answers);
    return (
      <div className="min-h-40 flex flex-col items-center justify-center gap-3 text-center">
        <p className="text-base font-medium">Quiz terminé !</p>
        <Link href={`/${bundle.localeUsed ?? locale}/results/${scoreKey}`}>
          <Button size="lg" className="cursor-pointer">Voir le résultat</Button>
        </Link>
      </div>
    );
  }

  const q = bundle.questions.questions[current];
  const showAd = current === 2 || current === 5; // non-intrusive placements

  return (
    <div className="space-y-6">
      {bundle.fallbackUsed && (
        <div role="status" aria-live="polite" className="text-xs text-muted-foreground">
          Content unavailable in your language. Switched to English.
        </div>
      )}
      <QuizCard question={q} currentIndex={current} total={total} onSelect={onSelect} />
      {showAd && <AdBanner />}
    </div>
  );
}
