import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

import { ServiceIcon } from '../ui/ServiceIcon';
import type { SERVICES } from '../../data/content';

type Service = (typeof SERVICES)[number]

interface ServiceSectionProps {
  service: Service
  isFirst?: boolean
}

export function ServiceSection({ service, isFirst = false }: ServiceSectionProps) {
  return (
    <section
      id={service.id}
      aria-labelledby={`${service.id}-heading`}
      className={`grid scroll-mt-24 grid-cols-1 gap-8 py-16 md:py-20 lg:grid-cols-12 lg:gap-8 ${
        isFirst ? '' : 'border-t border-stone'
      }`}
    >
      <figure className="lg:col-span-5">
        <div className="relative aspect-3/2 w-full overflow-hidden rounded-md bg-paper">
          <Image
            src={service.image}
            alt={`${service.name} — illustrative photograph`}
            fill
            sizes="(max-width: 1023px) 100vw, 42vw"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-3 text-[12px] text-muted">
          Illustrative photograph
        </figcaption>
      </figure>

      <div className="flex flex-col lg:col-span-6 lg:col-start-7">
        <div className="flex items-center gap-3 text-brass-ink">
          <ServiceIcon icon={service.icon} />
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em]">
            Service
          </span>
        </div>

        <h2
          id={`${service.id}-heading`}
          className="mt-4 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-evergreen sm:text-[34px]"
        >
          {service.name}
        </h2>

        <p className="mt-4 text-[16px] leading-relaxed text-muted">
          {service.description}
        </p>

        <h3 className="mt-8 text-[12px] font-semibold uppercase tracking-[0.16em] text-graphite">
          Scope of work
        </h3>

        <ul className="mt-4 grid grid-cols-1 gap-x-6 border-t border-stone sm:grid-cols-2">
          {service.scope.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 border-b border-stone py-3 text-[15px] text-graphite"
            >
              <Check
                aria-hidden="true"
                className="mt-1 h-3.5 w-3.5 shrink-0 text-brass-ink"
                strokeWidth={2}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-md border border-stone px-5 py-3 text-[14px] font-medium text-evergreen transition-colors duration-200 hover:bg-stone/20 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-evergreen"
          >
            Enquire about this service
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
              strokeWidth={1.75}
            />
          </Link>
        </div>
      </div>
    </section>
  );
};
