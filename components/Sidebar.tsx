import Link from 'next/link';
import { GITHUB_URL, type Dict, type Lang } from '@/lib/i18n';
import LangSwitch from './LangSwitch';
import NavLinks from './NavLinks';
import ThemeToggle from './ThemeToggle';

/** Left column on wide screens (sticky), top block on phones. */
export default function Sidebar({ lang, dict }: { lang: Lang; dict: Dict }) {
  return (
    <header className="side">
      <div>
        <Link href={`/${lang}`} className="brand">
          {dict.name}
        </Link>
        <p className="name-sub">{dict.nameSub}</p>
        <p className="tagline">{dict.tagline}</p>
        <p className="side-line">{dict.sideLine}</p>
        <NavLinks
          lang={lang}
          items={[
            ['', dict.nav.home],
            ['/projects', dict.nav.projects],
            ['/blog', dict.nav.blog],
            ['/about', dict.nav.about],
          ]}
        />
      </div>
      <div className="side-foot">
        <a href={GITHUB_URL}>{dict.github} ↗</a>
        <LangSwitch lang={lang} label={dict.switchTo} />
        <ThemeToggle toLight={dict.themeToLight} toDark={dict.themeToDark} />
      </div>
    </header>
  );
}
