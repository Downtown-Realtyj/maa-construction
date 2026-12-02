import { CtaBand } from '../ui/CtaBand';
import { PageIntro } from '../ui/PageIntro';
import { IMAGES } from '../../data/content';

import { BackgroundSection } from './sections/BackgroundSection';
import { ProprietorSection } from './sections/ProprietorSection';
import { ApproachSection } from './sections/ApproachSection';
import { DomainsSection } from './sections/DomainsSection';

export default function AboutPage() {
  return (
    <main className="min-h-full bg-ivory font-sans text-graphite">
      <PageIntro
        label="About Us"
        title="An infrastructure firm for civil, power and workforce delivery."
        lead="Maa Construction has worked in infrastructure development since 2006, taking on construction, electrical and manpower requirements for public and private clients."
        image={IMAGES.highway}
        imageAlt="A newly built highway through paddy fields"
      />

      <BackgroundSection />
      <ProprietorSection />
      <ApproachSection />
      <DomainsSection />

      <CtaBand />
    </main>
  );
};
