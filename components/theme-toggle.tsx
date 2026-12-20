'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { siteConfig } from '@/data/site';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const saved = localStorage.getItem('color-scheme');
    const initialDark = saved ? saved === 'dark' : mediaQuery.matches;
    setIsDark(initialDark);
    root.classList.toggle('dark', initialDark);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      const currentSaved = localStorage.getItem('color-scheme');
      if (!currentSaved) {
        setIsDark(e.matches);
        root.classList.toggle('dark', e.matches);
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        const nextDark = e.newValue ? e.newValue === 'dark' : mediaQuery.matches;
        setIsDark(nextDark);
        root.classList.toggle('dark', nextDark);
      }
    };

    mediaQuery.addEventListener('change', handleMediaChange);
    window.addEventListener('storage', handleStorage);

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    const root = document.documentElement;
    root.classList.toggle('dark', nextDark);

    const schemeValue = nextDark ? 'dark' : 'light';
    try {
      localStorage.setItem('color-scheme', schemeValue);
    } catch {
      // localStorage may fail in restricted/private sandboxes
    }

    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', schemeValue);
    }
  };

  const label = isDark
    ? siteConfig.themeToggleLightLabel
    : siteConfig.themeToggleDarkLabel;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="prism-bevel-sm group relative inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-prism-border bg-transparent p-2 text-positive hover:bg-negative-muted hover:text-prism-rose-ink"
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4 transition-transform group-hover:-rotate-12" aria-hidden="true" />
        )
      ) : (
        <span className="h-4 w-4" aria-hidden="true" />
      )}
      <span className="sr-only">{label}</span>
    </button>
  );
}
