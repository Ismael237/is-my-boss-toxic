import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/providers/theme-provider";
import { I18nProvider } from "../components/providers/i18n-provider";
import Link from "next/link";
import { SettingsMenu } from "../components/settings-menu";
import { CookieConsent } from "../components/cookie-consent";
import { AdsScript } from "../components/ads-script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mon Boss est-il Toxique?",
  description: "Quiz fun pour évaluer la toxicité d'un manager",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-dvh bg-background text-foreground`}>
        <ThemeProvider>
          <I18nProvider>
            <header className="w-full border-b border-border sticky top-0 z-40 bg-gradient-to-r from-primary/10 via-background to-primary/10 backdrop-blur supports-[backdrop-filter]:bg-transparent">
              <div className="mx-auto max-w-4xl px-4 h-14 flex items-center justify-between">
                <Link href="/en/quiz" className="font-semibold tracking-tight">
                  <span className="bg-gradient-to-r from-primary to-foreground bg-clip-text text-transparent">Mon Boss est-il Toxique?</span>
                </Link>
                <div className="flex items-center gap-1">
                  <SettingsMenu />
                </div>
              </div>
            </header>
            <main className="mx-auto max-w-3xl px-4 py-6">{children}</main>
            <CookieConsent />
            <AdsScript />
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
