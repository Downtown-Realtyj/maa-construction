import { CtaBand } from '../components/ui/CtaBand';

import { HeroSection } from '../components/HeroSection';
import { CompanyIntroSection } from '../components/CompanyIntroSection';
import { ServicesSection } from '../components/ServicesSection';
import { CapabilitiesShowcase } from '../components/CapabilitiesShowcase';
import { ExperienceSection } from '../components/ExperienceSection';
import { WhyChooseSection } from '../components/WhyChooseSection';

export interface HomeProps {
  registrationsVerified?: boolean
  referenceApproved?: boolean
}

export default function Home({
  registrationsVerified = false,
  referenceApproved = false,
}: HomeProps) {
  return (
    <div className="min-h-full bg-ivory font-sans text-graphite">
        <HeroSection />
        <CompanyIntroSection />
        <ServicesSection />
        <CapabilitiesShowcase />
        <ExperienceSection
          registrationsVerified={registrationsVerified}
          referenceApproved={referenceApproved}
        />
        <WhyChooseSection />
        <CtaBand />
    </div>
  )
}

