import Link from 'next/link';
import type { Dict, Lang } from '@/lib/i18n';
import LangSwitch from './LangSwitch';

export default function Nav({ lang, dict }: { lang: Lang; dict: Dict }) {
  const items = [
    ['', dict.nav.home],
    ['/projects', dict.nav.projects],
    ['/blog', dict.nav.blog],
    ['/about', dict.nav.about],
  ] as const;
  return (
    <header className="top">
      <nav aria-label="main">
        {items.map(([href, label]) => (
          <Link key={href} href={`/${lang}${href}`}>
            {label}
          </Link>
        ))}
      </nav>
      <LangSwitch lang={lang} label={dict.switchTo} />
    </header>
  );
}
