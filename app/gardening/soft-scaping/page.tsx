// Data
import { softscapingContent } from '../../data/pages-content/gardening-children/soft-scaping';

// Components
import {
  HeroSection,
  ServicePageServicesSection,
  HighlightsSection,
} from '../../components/sections';
import { JsonLd } from '@/app/components/JsonLd';

// SEO
import { pageMetadata, pages, serviceJsonLd } from '@/app/lib/seo';

export const metadata = pageMetadata(pages.softScaping);

export default function GardeningMaintenancePage() {
  const { hero, servicesSection, highlightsSection } = softscapingContent;

  return (
    <main className="bg-elysion-cream text-elysion-ink">
      <JsonLd data={serviceJsonLd(pages.softScaping)} />
      <HeroSection content={hero} sectionId="hero" />
      <ServicePageServicesSection
        content={servicesSection}
        sectionId="services"
      />
      <HighlightsSection content={highlightsSection} sectionId="highlights" />
    </main>
  );
}
