"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "../components/theme-toggle";
import { Settings } from "lucide-react";

export function SettingsMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <Button aria-haspopup="menu" aria-expanded={open} size="sm" variant="ghost" className="cursor-pointer" onClick={() => setOpen((v) => !v)}>
        <Settings className="size-4" />
        <span className="sr-only">Settings</span>
      </Button>
      {open && (
        <div role="menu" className="absolute right-0 mt-2 w-56 rounded-md border border-border bg-popover text-popover-foreground shadow-md p-3 z-50">
          <div className="text-xs font-medium text-muted-foreground mb-2">Parameters</div>
          <div className="space-y-3">
            <div>
              <div className="text-xs text-muted-foreground mb-1">Language</div>
              <LanguageSwitcher />
            </div>
            <div className="h-px bg-border" />
            <div className="flex items-center justify-between">
              <div className="text-sm">Theme</div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
