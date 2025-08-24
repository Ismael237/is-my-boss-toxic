import * as React from 'react';
import type { ResultData } from '../types/quiz.types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { AdBanner } from './AdBanner';
import { ShareButton } from './ShareButton';

export function ResultDisplay({
  scoreKey,
  resultData,
}: {
  scoreKey: 'boss-normal' | 'red-flags' | 'boss-toxique' | 'fuyez';
  resultData: ResultData;
}) {
  const info = resultData.results[scoreKey];
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{info.title}</CardTitle>
          <CardDescription>{info.subtitle}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-base leading-7">{info.description}</p>
          <p className="text-sm font-medium">{info.advice}</p>
          <div className="flex gap-2">
            <ShareButton text={info.shareText} />
          </div>
        </CardContent>
      </Card>
      <AdBanner />
      <section>
        <h3 className="text-lg font-semibold mb-2">Fun facts</h3>
        <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
          {resultData.funFacts.map((fact, i) => (
            <li key={i}>{fact}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
