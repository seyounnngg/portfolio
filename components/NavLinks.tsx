'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Lang } from '@/lib/i18n';

/** True when `pathname` is the page `href` or one of its sub-pages (home only matches itself). */
export function isActive(pathname: string, href: string, home: string): boolean {
  if (href === home) return pathname === home;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function NavLinks({ lang, items }: { lang: Lang; items: readonly (readonly [string, string])[] }) {
  const pathname = usePathname() ?? `/${lang}`;
  const home = `/${lang}`;
  return (
    <nav aria-label="main" className="nav">
      {items.map(([path, label]) => {
        const href = `${home}${path}`;
        const active = isActive(pathname, href, home);
        return (
          <Link key={href} href={href} className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined}>
            <span className="nav-line" aria-hidden="true" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
