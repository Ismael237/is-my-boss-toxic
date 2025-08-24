"use client";
import React from 'react';
import { useParams } from 'next/navigation';
import { QuizEngine } from '../../../components/QuizEngine';

export default function QuizPage() {
  const params = useParams<{ locale: string }>();
  const locale = params?.locale ?? 'en';
  return <QuizEngine locale={locale} />;
}
