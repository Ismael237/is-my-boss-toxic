"use client";
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { loadQuizData } from '../../../../lib/quiz/data-loader';
import { ResultDisplay } from '../../../../components/ResultDisplay';
import type { ResultData } from '../../../../lib/quiz/validation';

export default function ResultPage() {
  const params = useParams<{ locale: string; score: 'boss-normal' | 'red-flags' | 'boss-toxique' | 'fuyez' }>();
  const locale = params?.locale ?? 'en';
  const score = (params?.score ?? 'boss-normal') as 'boss-normal' | 'red-flags' | 'boss-toxique' | 'fuyez';

  const [data, setData] = useState<ResultData | null>(null);

  useEffect(() => {
    let mounted = true;
    loadQuizData(locale)
      .then((b) => {
        if (!mounted) return;
        setData(b.results);
      })
      .catch(() => {
        // noop: could show error UI
      });
    return () => {
      mounted = false;
    };
  }, [locale]);

  // Clear quiz progress when user lands on results page
  useEffect(() => {
    try {
      localStorage.removeItem(`quiz:${locale}:current`);
      localStorage.removeItem(`quiz:${locale}:answers`);
    } catch {}
  }, [locale]);

  if (!data) return <div>Loading...</div>;

  return <ResultDisplay scoreKey={score} resultData={data} />;
}
