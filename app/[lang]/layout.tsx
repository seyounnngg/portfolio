import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import StatusLine from '@/components/StatusLine';
import { GITHUB_URL, LANGS, isLang, t } from '@/lib/i18n';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import 'pretendard-jp/dist/web/variable/pretendardvariable-jp-dynamic-subset.css';
import '../globals.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = t(lang);
  return {
    title: { default: d.htmlTitle, template: `%s | ${d.name}` },
    description: d.description,
    metadataBase: new URL('https://seyoung.hgu.app'),
    alternates: { languages: { ja: '/ja', ko: '/ko' } },
  };
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0a0a0a' };

// Dark is the default; a saved choice ("light") is applied before the first paint.
const THEME_SCRIPT = `try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}`;

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = t(lang);
  return (
    <html lang={lang} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <Header lang={lang} dict={d} />
        <main className="page">{children}</main>
        <footer className="foot">
          <div className="foot-inner">
            <StatusLine dict={d.status} />
            <span className="foot-links">
              <a href={GITHUB_URL}>GitHub</a>
              <a href={`${GITHUB_URL}/portfolio`}>{d.footer}</a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
