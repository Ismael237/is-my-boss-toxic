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
    <Card className="shadow-sm border-border/60">
      <CardHeader>
        <CardTitle>
          {currentIndex + 1} / {total}
        </CardTitle>
        <CardDescription className="capitalize">{question.category}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-6 text-lg font-medium text-center">{question.question}</p>
        <div className="grid gap-2 place-items-center text-center">
          {question.options.map((opt, i) => (
            <Button
              key={i}
              variant="outline"
              aria-label={opt.text}
              className={cn(
                'w-fit max-w-full justify-center cursor-pointer transition-all duration-200 whitespace-normal',
                'hover:translate-x-0.5 hover:border-primary hover:bg-primary/5',
                'active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-primary/40'
              )}
              onClick={() => onSelect(opt, i)}
            >
              {opt.text}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
