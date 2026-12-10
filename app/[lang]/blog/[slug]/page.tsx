import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LANGS, type Lang, t } from '@/lib/i18n';
import { getPublishedPosts, getPost } from '@/lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.flatMap((lang) => getPublishedPosts().map((p) => ({ lang, slug: p.slug })));
}

type Params = Promise<{ lang: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const d = t(lang as Lang);
  return (
    <article className="post" lang={post.lang}>
      <p>
        <Link href={`/${lang}/blog`}>{d.backToBlog}</Link>
      </p>
      <h1>{post.title}</h1>
      <p className="meta">
        <time className="mono" dateTime={post.date}>{post.date}</time>
        {post.draft && <span className="badge">{d.draft}</span>}
      </p>
      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}
