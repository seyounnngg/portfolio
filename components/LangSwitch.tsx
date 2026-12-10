'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Lang } from '@/lib/i18n';

/** Link to the same page in the other language. */
export function otherLangPath(pathname: string, to: Lang): string {
  const rest = pathname.replace(/^\/(ja|ko)(?=\/|$)/, '');
  return `/${to}${rest}`;
}

export default function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const pathname = usePathname() ?? `/${lang}`;
  const to: Lang = lang === 'ja' ? 'ko' : 'ja';
  return (
    <Link className="lang" href={otherLangPath(pathname, to)} hrefLang={to} lang={to}>
      {label}
    </Link>
  );
}
