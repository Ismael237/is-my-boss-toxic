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
    return <div>Loading...</div>;
  }

  // minimal non-blocking notice will render below if needed

  if (resumePrompted) {
    return (
      <div className="space-y-4">
        <p className="text-sm">Reprendre votre quiz ?</p>
        <div className="flex gap-2">
          <Button onClick={() => setResumePrompted(false)}>Resume</Button>
          <Button variant="outline" onClick={restart}>Restart</Button>
        </div>
      </div>
    );
  }

  if (hasCompleted) {
    const scoreKey = Engine.calculateScoreKey(answers);
    return (
      <div className="space-y-4">
        <p className="text-base">Quiz completed!</p>
        <Link href={`/${bundle.localeUsed ?? locale}/results/${scoreKey}`}>
          <Button>See result</Button>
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
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={() => setCurrent(Math.max(0, current - 1))} disabled={current === 0}>Previous</Button>
        <div className="text-sm text-muted-foreground">
          {current + 1} / {total}
        </div>
        <Button onClick={() => setCurrent(Math.min(total - 1, current + 1))} disabled={current >= total - 1}>Next</Button>
      </div>
      {showAd && <AdBanner />}
    </div>
  );
}
