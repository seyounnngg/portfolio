'use client';

import { useEffect, useState } from 'react';

type Theme = 'dark' | 'light';

/** Switches between the dark default and light; the choice is kept in localStorage. */
export default function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  }, []);

  const next: Theme = theme === 'dark' ? 'light' : 'dark';
  const label = next === 'light' ? toLight : toDark;

  return (
    <button
      type="button"
      className="theme"
      aria-label={label}
      title={label}
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem('theme', next);
        } catch {}
        setTheme(next);
      }}
    >
      {theme === 'dark' ? '☾ dark' : '☀ light'}
    </button>
  );
}
