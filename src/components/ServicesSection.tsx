import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { Label } from './ui/Button';
import { ServiceIcon } from './ui/ServiceIcon';
import { SERVICES } from '../data/content';

const textLink =
  'inline-flex items-center gap-2 text-[14px] font-medium text-brass-ink transition-colors duration-200 hover:text-evergreen'

export function ServicesSection() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-300 px-5 py-20 sm:px-8 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-160">
            <Label>Services</Label>
            <h2 className="mt-6 font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-evergreen sm:text-[42px]">
              Capabilities across essential infrastructure.
            </h2>
          </div>

          <Link href="/services" className={textLink}>
            All services
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-stone bg-stone sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <li key={service.id} className="flex">
              <Link
                href="/services"
                className="group flex w-full flex-col bg-paper p-7 transition-colors duration-200 hover:bg-ivory"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-stone text-evergreen">
                  <ServiceIcon icon={service.icon} />
                </span>

                <h3 className="mt-8 font-display text-[18px] font-semibold leading-snug text-evergreen">
                  {service.name}
                </h3>

                <p className="mt-3 text-[14px] leading-relaxed text-muted">
                  {service.short}
                </p>

                <span className="mt-auto flex items-center gap-1.5 pt-8 text-[13px] font-medium text-brass-ink">
                  Explore Service
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </span>
              </Link>
            </li>
          ))}

          <li className="flex">
            <div className="flex w-full flex-col justify-between bg-evergreen p-7 text-ivory">
              <div>
                <p className="font-display text-[20px] font-semibold leading-snug">
                  Need a combination of these on one site?
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-ivory/70">
                  Civil, electrical and workforce scope can be coordinated
                  together.
                </p>
              </div>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center justify-start gap-2 text-[14px] font-medium text-ivory transition-colors hover:text-brass"
              >
                Discuss a Project
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}
