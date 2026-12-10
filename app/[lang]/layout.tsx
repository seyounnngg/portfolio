import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import { GITHUB_URL, LANGS, isLang, t } from '@/lib/i18n';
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

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#ffffff' };

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = t(lang);
  return (
    <html lang={lang}>
      <body>
        <div className="wrap">
          <Nav lang={lang} dict={d} />
          <main>{children}</main>
          <footer>
            <a href={`${GITHUB_URL}/portfolio`}>{d.footer}</a>
          </footer>
        </div>
      </body>
    </html>
  );
}
