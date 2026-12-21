// Data
import { carpentryContent } from '../../data/pages-content/landscaping-children/carpentry';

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

export const metadata = pageMetadata(pages.carpentry);

export default function GardeningMaintenancePage() {
  const { hero, servicesSection, highlightsSection, processSection } =
    carpentryContent;

  return (
    <main className="bg-elysion-cream text-elysion-ink">
      <JsonLd data={serviceJsonLd(pages.carpentry)} />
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
