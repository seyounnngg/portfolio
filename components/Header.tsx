import Link from 'next/link';
import type { Dict, Lang } from '@/lib/i18n';
import LangSwitch from './LangSwitch';
import NavLinks from './NavLinks';
import ThemeToggle from './ThemeToggle';

export default function Header({ lang, dict }: { lang: Lang; dict: Dict }) {
  return (
    <header className="top">
      <div className="top-inner">
        <Link href={`/${lang}`} className="brand">
          {dict.name}
        </Link>
        <div className="top-right">
          <NavLinks
            lang={lang}
            items={[
              ['', dict.nav.home],
              ['/projects', dict.nav.projects],
              ['/blog', dict.nav.blog],
              ['/about', dict.nav.about],
            ]}
          />
          <span className="top-tools">
            <LangSwitch lang={lang} label={dict.switchTo} />
            <ThemeToggle labels={{ light: dict.themeLight, dark: dict.themeDark, toLight: dict.themeToLight, toDark: dict.themeToDark }} />
          </span>
        </div>
      </div>
    </header>
  );
}
