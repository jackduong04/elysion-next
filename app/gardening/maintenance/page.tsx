// Data
import { maintenanceContent } from '../../data/pages-content/gardening-children/maintenance';
import { guides } from '@/app/data/pages-content/guides';

// Components
import { Breadcrumbs } from '@/app/components/Breadcrumbs';
import {
  GuideSection,
  HeroSection,
  ServicePageServicesSection,
} from '../../components/sections';
import { JsonLd } from '@/app/components/JsonLd';

// SEO
import { pageMetadata, pages, serviceJsonLd } from '@/app/lib/seo';

export const metadata = pageMetadata(pages.maintenance);

export default function GardeningMaintenancePage() {
  const { hero, servicesSection } = maintenanceContent;

  return (
    <main className="bg-elysion-cream text-elysion-ink">
      <JsonLd data={serviceJsonLd(pages.maintenance)} />
      <HeroSection
        content={hero}
        sectionId="hero"
        breadcrumbs={<Breadcrumbs page={pages.maintenance} tone="light" />}
      />
      <ServicePageServicesSection
        content={servicesSection}
        sectionId="services"
      />
      <GuideSection guide={guides.maintenance} />
    </main>
  );
}
