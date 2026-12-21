import { pageMetadata, pages } from '../lib/seo';

// Here because the page itself is a client component, which cannot export metadata
export const metadata = pageMetadata(pages.about);

export default function AboutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
