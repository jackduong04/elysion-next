// Data
import { commercialContent } from '../data/pages-content/commercial/commercial';
import { guides } from '@/app/data/pages-content/guides';

// Components
import { Breadcrumbs } from '@/app/components/Breadcrumbs';
import {
  GuideSection,
  HeroSection,
  ServicePageServicesSection,
  HighlightsSection,
} from '../components/sections';
import { JsonLd } from '@/app/components/JsonLd';

// SEO
import { pageMetadata, pages, serviceJsonLd } from '@/app/lib/seo';

export const metadata = pageMetadata(pages.commercial);

export default function DesignPage() {
  const { hero, servicesSection, highlightsSection } = commercialContent;

  return (
    <main className="bg-elysion-cream text-elysion-ink">
      <JsonLd data={serviceJsonLd(pages.commercial)} />
      <HeroSection
        content={hero}
        sectionId="hero"
        breadcrumbs={<Breadcrumbs page={pages.commercial} tone="light" />}
      />
      <ServicePageServicesSection
        content={servicesSection}
        sectionId="services"
      />
      <HighlightsSection content={highlightsSection} sectionId="highlights" />
      <GuideSection guide={guides.commercial} />
    </main>
  );
}
