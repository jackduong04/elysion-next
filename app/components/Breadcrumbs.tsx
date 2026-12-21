// Node modules
import Link from 'next/link';

// SEO
import { SITE_URL } from '../lib/seo';

// Components
import { JsonLd } from './JsonLd';

type BreadcrumbsProps = {
  /** Every parent is the home page: the site has no category pages. */
  page: { breadcrumb: string; path: string };
  tone?: 'light' | 'dark';
};

export function Breadcrumbs({ page, tone = 'dark' }: BreadcrumbsProps) {
  const color =
    tone === 'light' ? 'text-elysion-cream' : 'text-elysion-forest/80';

  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${color}`}>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { name: 'Home', path: '/' },
            { name: page.breadcrumb, path: page.path },
          ].map(({ name, path }, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name,
            item: `${SITE_URL}${path}`,
          })),
        }}
      />
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link
            href="/"
            className="underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-elysion-gold"
          >
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">{page.breadcrumb}</li>
      </ol>
    </nav>
  );
}
