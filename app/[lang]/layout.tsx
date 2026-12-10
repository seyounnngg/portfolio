import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { GITHUB_URL, LANGS, isLang, t } from '@/lib/i18n';
import '@fontsource/noto-sans-jp/400.css';
import '@fontsource/noto-sans-jp/700.css';
import '@fontsource/noto-sans-kr/400.css';
import '@fontsource/noto-sans-kr/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/600.css';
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

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#101214' };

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
        <div className="shell">
          <Sidebar lang={lang} dict={d} />
          <main className="content">
            {children}
            <footer>
              <a href={`${GITHUB_URL}/portfolio`}>{d.footer}</a>
            </footer>
          </main>
        </div>
      </body>
    </html>
  );
}
