// Data
import { softscapingContent } from '../../data/pages-content/gardening-children/soft-scaping';
import { guides } from '@/app/data/pages-content/guides';

// Components
import { Breadcrumbs } from '@/app/components/Breadcrumbs';
import {
  GuideSection,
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
      <HeroSection
        content={hero}
        sectionId="hero"
        breadcrumbs={<Breadcrumbs page={pages.softScaping} tone="light" />}
      />
      <ServicePageServicesSection
        content={servicesSection}
        sectionId="services"
      />
      <HighlightsSection content={highlightsSection} sectionId="highlights" />
      <GuideSection guide={guides.softScaping} />
    </main>
  );
}
