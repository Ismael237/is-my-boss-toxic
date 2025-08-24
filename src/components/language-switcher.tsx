"use client";
import { usePathname, useRouter } from "next/navigation";
import { useMemo } from "react";
import { Button } from "./ui/button";

const locales = ["fr", "en", "es", "de"] as const;
type Locale = typeof locales[number];
const isLocale = (s: string): s is Locale => (locales as readonly string[]).includes(s);

export function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const current = useMemo(() => {
    const parts = pathname?.split("/") ?? [];
    // expecting /[locale]/...
    return parts[1] && isLocale(parts[1]) ? parts[1] : "en";
  }, [pathname]);

  function toLocale(next: Locale) {
    if (!pathname) return;
    const parts = pathname.split("/");
    if (parts[1] && isLocale(parts[1])) {
      parts[1] = next;
      router.push(parts.join("/"));
    } else {
      router.push(`/${next}/quiz`);
    }
  }

  return (
    <div className="flex items-center gap-1">
      {locales.map((loc) => (
        <Button key={loc} size="sm" variant={loc === current ? "default" : "ghost"} onClick={() => toLocale(loc)}>
          {loc.toUpperCase()}
        </Button>
      ))}
    </div>
  );
}
