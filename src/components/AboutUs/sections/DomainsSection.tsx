import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Label } from '../../ui/Button';
import { DOMAINS } from '../../../data/about-data';

export function DomainsSection() {
  return (
    <section className="bg-evergreen text-ivory">
      <div className="mx-auto max-w-300 px-5 py-20 sm:px-8 md:py-28">
        <Label tone="light">Core business domains</Label>

        <div className="mt-12 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {DOMAINS.map((domain) => (
            <div key={domain.name} className="border-t border-ivory/20 py-7">
              <h3 className="font-display text-[26px] font-semibold">
                {domain.name}
              </h3>
              <ul className="mt-5 space-y-2 text-[14px] text-ivory/70">
                {domain.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Link
          href="/services"
          className="mt-10 inline-flex items-center gap-2 text-[14px] font-medium text-ivory transition-colors duration-200 hover:text-brass"
        >
          See all services
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </Link>
      </div>
    </section>
  )
}
