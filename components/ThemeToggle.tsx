'use client';

import { useEffect, useState } from 'react';

type Theme = 'dark' | 'light';
type Labels = { light: string; dark: string; toLight: string; toDark: string };

/** Text link that switches between the dark default and light; the choice is kept in localStorage. */
export default function ThemeToggle({ labels }: { labels: Labels }) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  }, []);

  const next: Theme = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      className="theme"
      aria-label={next === 'light' ? labels.toLight : labels.toDark}
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem('theme', next);
        } catch {}
        setTheme(next);
      }}
    >
      {next === 'light' ? labels.light : labels.dark}
    </button>
  );
}
