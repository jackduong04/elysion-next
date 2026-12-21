// Data
import { foundationContent } from '../../data/pages-content/landscaping-children/foundation';

// Components
import {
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
      <HeroSection content={hero} sectionId="hero" />
      <ServicePageServicesSection
        content={servicesSection}
        sectionId="services"
      />
      <HighlightsSection content={highlightsSection} sectionId="highlights" />
      <ProcessSection content={processSection} sectionId="process" />
    </main>
  );
}
