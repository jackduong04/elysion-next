import type { Metadata } from 'next';

export const SITE_URL = 'https://elysion.co.nz';
export const SITE_NAME = 'Elysion Landscaping';

const ogImage = {
  url: '/images/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'A finished garden by Elysion Landscaping in Auckland',
};

type PageSeo = {
  /** Without the brand: the root layout's title template adds it. */
  title: string;
  description: string;
  /** Trailing slash required, to match `trailingSlash` in next.config.ts. */
  path: `/${string}/` | '/';
  /** Name in the breadcrumb trail; every page but home has one. */
  breadcrumb?: string;
  /** Set on service pages: the name used in the Service structured data. */
  serviceType?: string;
};

export const pages = {
  home: {
    title: 'Landscaping & Garden Design Auckland',
    description:
      'Landscape design, decks, retaining walls, planting and garden maintenance for homes and businesses across Greater Auckland. Talk to Elysion Landscaping.',
    path: '/',
  },
  carpentry: {
    title: 'Decks, Fences & Timber Walls Auckland',
    description:
      'Decks, fences, gates, planter boxes and timber retaining walls built by licensed carpenters and Licensed Building Practitioners across Auckland.',
    path: '/landscaping/carpentry/',
    breadcrumb: 'Outdoor carpentry',
    serviceType: 'Landscape carpentry',
  },
  foundation: {
    title: 'Paving, Drainage & Block Walls Auckland',
    description:
      'Concrete pads and driveways, drainage, paving, footpaths and concrete block retaining walls across Auckland. Groundwork built to last.',
    path: '/landscaping/foundation/',
    breadcrumb: 'Landscape foundations',
    serviceType: 'Landscape groundwork and paving',
  },
  softScaping: {
    title: 'Planting & Soft Landscaping Auckland',
    description:
      'Soft landscaping across Auckland: site clearing and preparation, soil conditioning, planting and mulching for gardens that settle in and grow well.',
    path: '/gardening/soft-scaping/',
    breadcrumb: 'Soft-scaping',
    serviceType: 'Soft landscaping',
  },
  maintenance: {
    title: 'Garden Maintenance Auckland',
    description:
      'Lawn care, hedge trimming, ongoing garden maintenance and seasonal clear-outs for Auckland homes. Reliable care that keeps your garden healthy all year.',
    path: '/gardening/maintenance/',
    breadcrumb: 'Garden maintenance',
    serviceType: 'Garden maintenance',
  },
  commercial: {
    title: 'Commercial Landscaping Auckland',
    description:
      'Commercial landscaping, grounds maintenance and pressure washing for Auckland businesses, developments and managed properties, done reliably and to plan.',
    path: '/commercial/',
    breadcrumb: 'Commercial landscaping',
    serviceType: 'Commercial landscaping',
  },
  design: {
    title: 'Landscape Design Auckland',
    description:
      'Landscape design in Auckland, from concept renders and planting plans to structural drawings and consented work, so you know what you are building.',
    path: '/design/',
    breadcrumb: 'Landscape design',
    serviceType: 'Landscape design',
  },
  about: {
    title: 'About Us',
    description:
      'Meet Elysion Landscaping, an Auckland team of horticulturists, designers and craftsmen creating gardens that feel like they have always been there.',
    path: '/about/',
    breadcrumb: 'About',
  },
  contact: {
    title: 'Contact Us',
    description:
      'Get a free landscaping or garden maintenance quote in Auckland. Call Elysion Landscaping on 020 4068 0173, email us, or send your project details online.',
    path: '/contact/',
    breadcrumb: 'Contact',
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'How we collect, use, and protect your personal information.',
    path: '/terms/privacy/',
    breadcrumb: 'Privacy policy',
  },
  tos: {
    title: 'Terms of Service',
    description:
      'Our standard terms and conditions for landscaping and garden services.',
    path: '/terms/tos/',
    breadcrumb: 'Terms of service',
  },
} satisfies Record<string, PageSeo>;

export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    // absolute: a title template does not apply to the segment that defines it (home)
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    // Next.js replaces these objects whole, so each page needs the full set
    openGraph: {
      type: 'website',
      locale: 'en_NZ',
      url: path,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

const BUSINESS_ID = `${SITE_URL}/#business`;

export const businessJsonLd = {
  '@context': 'https://schema.org',
  // The second type is a kind of LocalBusiness; some checkers only know the first
  '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
  '@id': BUSINESS_ID,
  name: SITE_NAME,
  legalName: 'Elysion Limited',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo.png`,
  image: `${SITE_URL}${ogImage.url}`,
  telephone: '+642040680173',
  email: 'jack@elysion.co.nz',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Auckland',
    addressCountry: 'NZ',
  },
  areaServed: { '@type': 'City', name: 'Auckland' },
  sameAs: [
    'https://www.instagram.com/elysion.nz',
    'https://www.facebook.com/elysionnz',
    'https://www.tiktok.com/@elysion.nz',
  ],
};

export const serviceJsonLd = ({
  title,
  description,
  path,
  serviceType,
}: PageSeo) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: title,
  serviceType,
  description,
  url: `${SITE_URL}${path}`,
  provider: { '@id': BUSINESS_ID },
  areaServed: { '@type': 'City', name: 'Auckland' },
});
