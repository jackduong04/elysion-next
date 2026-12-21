// Data
import { designContent } from '../data/pages-content/design/design';
import { guides } from '@/app/data/pages-content/guides';

// Components
import { Breadcrumbs } from '@/app/components/Breadcrumbs';
import {
  GuideSection,
  HeroSection,
  ServicePageServicesSection,
  HighlightsSection,
  ProcessSection,
} from '../components/sections';
import BookSlider from '@/app/components/flip-book/BookSlider';
import { JsonLd } from '@/app/components/JsonLd';

// SEO
import { pageMetadata, pages, serviceJsonLd } from '@/app/lib/seo';

export const metadata = pageMetadata(pages.design);

export default function DesignPage() {
  const { hero, servicesSection, highlightsSection, processSection } =
    designContent;

  return (
    <main className="bg-elysion-cream text-elysion-ink">
      <JsonLd data={serviceJsonLd(pages.design)} />
      <HeroSection
        content={hero}
        sectionId="hero"
        breadcrumbs={<Breadcrumbs page={pages.design} tone="light" />}
      />
      <ServicePageServicesSection
        content={servicesSection}
        sectionId="services"
      />
      <HighlightsSection content={highlightsSection} sectionId="highlights" />
      <ProcessSection content={processSection} sectionId="process" />
      <BookSlider />
      <GuideSection guide={guides.design} />
    </main>
  );
}
