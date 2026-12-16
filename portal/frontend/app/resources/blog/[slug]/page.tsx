import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Prose } from '../../../../components/ui/rich-text';
import { getLocale } from '../../../../lib/i18n/server';
import { KA_TEXT } from '../../../../lib/i18n/ka-text';
import { formatDate, getPost, listPosts } from '../../../../lib/blog';

/** Georgian article when one exists, otherwise the English source. */
function postFor(slug: string, locale: string) {
  return (locale === 'ka' ? getPost(slug, 'ka') : null) ?? getPost(slug, 'en');
}

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return listPosts('en').map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const post = postFor(slug, locale);
  if (!post) return { title: locale === 'ka' ? KA_TEXT['Blog'] : 'Blog' };
  return { title: post.title, description: post.summary };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const locale = await getLocale();
  const ka = locale === 'ka';
  const post = postFor(slug, locale);
  if (!post) notFound();
  const date = ka
    ? (Number.isNaN(new Date(post.date + 'T00:00:00Z').getTime())
        ? post.date
        : new Date(post.date + 'T00:00:00Z').toLocaleDateString('ka-GE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }))
    : formatDate(post.date);
  return (
    <section className="page">
      <div className="pad">
        <p className="page__eyebrow">
          <Link href="/resources/blog">{ka ? KA_TEXT['Blog'] : 'Blog'}</Link> · {date}
        </p>
        <h1 className="page__title" style={{ fontSize: 'clamp(32px, 4.6vw, 56px)' }}>
          {post.title}
        </h1>
        {post.summary ? <p className="page__lead">{post.summary}</p> : null}
        <article className="post glass">
          <Prose source={post.body} />
          <p className="blog-item__meta" style={{ marginTop: 32 }}>
            {post.author}
            {post.tags.length ? ` · ${post.tags.join(' · ')}` : ''}
          </p>
        </article>
        <div className="pack-ctas">
          <Link className="btn-ghost" href="/resources/blog">
            {ka ? KA_TEXT['← All posts'] : '← All posts'}
          </Link>
          <Link className="btn-ghost" href="/contact">
            {ka ? KA_TEXT['Contact us →'] : 'Contact us →'}
          </Link>
        </div>
      </div>
    </section>
  );
}
