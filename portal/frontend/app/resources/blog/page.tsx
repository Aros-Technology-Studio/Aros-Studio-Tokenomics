import Link from 'next/link';
import type { Metadata } from 'next';
import { localizedMetadata } from '../../../components/ui/localized-metadata';
import { PackPage } from '../../../components/ui/pack-page';
import { loadContentPack } from '../../../lib/content-pack';
import { getLocale } from '../../../lib/i18n/server';
import { formatDate, listPosts } from '../../../lib/blog';

function postDate(iso: string, locale: string): string {
  if (locale !== 'ka') return formatDate(iso);
  const d = new Date(iso + 'T00:00:00Z');
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('ka-GE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

const META: Metadata = {
  title: 'Blog',
  description: 'Notes from Aros Studio on institutional settlement, Proof of Transaction, and the boundaries we build in on purpose.',
};

export function generateMetadata(): Promise<Metadata> {
  return localizedMetadata(META);
}

/** Index copy lives in content-packs/blog.en.md; posts in content-packs/blog/<slug>.en.md. */
export default async function BlogPage() {
  const locale = await getLocale();
  const posts = listPosts(locale);
  return (
    <PackPage pack={loadContentPack('blog', locale)}>
      <div className="blog-list">
        {posts.map((p) => (
          <Link key={p.slug} href={`/resources/blog/${p.slug}`} className="blog-item glass">
            <span className="blog-item__meta">
              {postDate(p.date, locale)}
              {p.tags.length ? ` · ${p.tags.join(' · ')}` : ''}
            </span>
            <h2>{p.title}</h2>
            <p>{p.summary}</p>
          </Link>
        ))}
      </div>
    </PackPage>
  );
}
