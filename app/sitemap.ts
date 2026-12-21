import { MetadataRoute } from 'next';

import { SITE_URL, pages } from './lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages).map(({ path }) => ({
    url: `${SITE_URL}${path}`,
  }));
}
