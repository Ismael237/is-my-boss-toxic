import Link from "next/link";
import { LanguageSwitcher } from "../components/language-switcher";
import { Button } from "../components/ui/button";

export default function Home() {
  return (
    <div className="min-h-dvh flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
            New • Social Quiz
          </div>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Mon Boss est-il <span className="text-primary">Toxique</span> ?
        </h1>
        <p className="text-muted-foreground">
          Un quiz fun et éducatif pour évaluer les comportements managériaux. Sélectionnez votre langue et démarrez en 2 minutes.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/fr/quiz"><Button size="lg">Commencer (FR)</Button></Link>
          <Link href="/en/quiz"><Button size="lg" variant="outline">Start (EN)</Button></Link>
        </div>
        <div className="flex items-center justify-center">
          <LanguageSwitcher />
        </div>
        <p className="text-xs text-muted-foreground">Aucune donnée personnelle n&rsquo;est collectée. Cookies minimaux.</p>
      </div>
    </div>
  );
}
