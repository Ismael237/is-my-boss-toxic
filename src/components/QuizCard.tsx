"use client";
import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { cn } from '../lib/utils';
import type { Question, QuestionOption } from '../types/quiz.types';

type Props = {
  question: Question;
  onSelect: (option: QuestionOption, index: number) => void;
  currentIndex: number;
  total: number;
};

export function QuizCard({ question, onSelect, currentIndex, total }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {currentIndex + 1} / {total}
        </CardTitle>
        <CardDescription className="capitalize">{question.category}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-lg font-medium">{question.question}</p>
        <div className="grid gap-2">
          {question.options.map((opt, i) => (
            <Button key={i} variant="outline" className={cn('justify-start')} onClick={() => onSelect(opt, i)}>
              {opt.text}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
