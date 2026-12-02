import { CtaBand } from '../ui/CtaBand';
import { PageIntro } from '../ui/PageIntro';
import { SERVICES } from '../../data/content';
import { ServiceSection } from './ServiceSection'
import { ServicesIndex } from './ServicesIndex'

export default function ServicesPage() {
  return (
    <main className="min-h-full bg-ivory font-sans text-graphite">
      <PageIntro
        label="Our Services"
        title="Seven services, one point of coordination."
        lead="Each service can be engaged on its own or combined with others on the same site for civil, electrical and workforce scope organised together."
      />

      <ServicesIndex services={SERVICES} />

      <div className="mx-auto max-w-300 px-5 sm:px-8">
        {SERVICES.map((service, index) => (
          <ServiceSection
            key={service.id}
            service={service}
            isFirst={index === 0}
          />
        ))}
      </div>

      <CtaBand />
    </main>
  )
}
