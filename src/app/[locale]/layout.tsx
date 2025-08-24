import type { Metadata } from "next";
import { ReactNode } from "react";

export const dynamic = 'force-static';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: {
      default: "Mon Boss est-il Toxique?",
      template: "%s | Mon Boss est-il Toxique?",
    },
    description: "Quiz fun pour évaluer la toxicité d'un manager",
    alternates: {
      canonical: `/${locale}/quiz`,
    },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <div lang={locale}>
      {children}
    </div>
  );
}
