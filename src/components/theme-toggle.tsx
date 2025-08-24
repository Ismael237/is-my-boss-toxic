"use client";
import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "./providers/theme-provider";
import { Button } from "./ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <div className="flex items-center gap-2">
      <Button aria-label="Light theme" variant={theme === 'light' ? 'default' : 'ghost'} size="sm" onClick={() => setTheme('light')}>
        <Sun className="h-4 w-4" />
      </Button>
      <Button aria-label="Dark theme" variant={theme === 'dark' ? 'default' : 'ghost'} size="sm" onClick={() => setTheme('dark')}>
        <Moon className="h-4 w-4" />
      </Button>
      <Button aria-label="System theme" variant={theme === 'system' ? 'default' : 'ghost'} size="sm" onClick={() => setTheme('system')}>
        <Monitor className="h-4 w-4" />
      </Button>
    </div>
  );
}
