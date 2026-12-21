// Data
import { foundationContent } from '../../data/pages-content/landscaping-children/foundation';
import { guides } from '@/app/data/pages-content/guides';

// Components
import { Breadcrumbs } from '@/app/components/Breadcrumbs';
import {
  GuideSection,
  HeroSection,
  ServicePageServicesSection,
  HighlightsSection,
  ProcessSection,
} from '../../components/sections';
import { JsonLd } from '@/app/components/JsonLd';

// SEO
import { pageMetadata, pages, serviceJsonLd } from '@/app/lib/seo';

export const metadata = pageMetadata(pages.foundation);

export default function GardeningMaintenancePage() {
  const { hero, servicesSection, highlightsSection, processSection } =
    foundationContent;

  return (
    <main className="bg-elysion-cream text-elysion-ink">
      <JsonLd data={serviceJsonLd(pages.foundation)} />
      <HeroSection
        content={hero}
        sectionId="hero"
        breadcrumbs={<Breadcrumbs page={pages.foundation} tone="light" />}
      />
      <ServicePageServicesSection
        content={servicesSection}
        sectionId="services"
      />
      <HighlightsSection content={highlightsSection} sectionId="highlights" />
      <ProcessSection content={processSection} sectionId="process" />
      <GuideSection guide={guides.foundation} />
    </main>
  );
}
