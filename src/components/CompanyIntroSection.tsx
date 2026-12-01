import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Label } from '../components/ui/Button';
import { CONTACT } from '../data/content';

const companyDetails = [
  { label: 'Established', value: '2006' },
  { label: 'Business structure', value: 'Proprietorship' },
  { label: 'Proprietor', value: CONTACT.proprietor },
  { label: 'Location', value: CONTACT.location },
  {
    label: 'Core domains',
    value: 'Civil, Power, Infrastructure and Workforce',
  },
]

export function CompanyIntroSection() {
  return (
    <section className="border-t border-stone">
      <div className="mx-auto grid max-w-300 grid-cols-1 gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Label>About the firm</Label>
          <h2 className="mt-6 font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-evergreen sm:text-[42px]">
            A partner for infrastructure delivery.
          </h2>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-[18px] leading-relaxed text-graphite">
            Maa Construction is a proprietorship infrastructure-development
            firm established in 2006 by Dhananjay Kumar and based in Patna,
            Bihar.
          </p>

          <p className="mt-5 text-[16px] leading-relaxed text-muted">
            The firm undertakes civil construction, road and bridge works,
            power and electrical infrastructure, and the supply of skilled
            and unskilled manpower — coordinating resources around the
            specific requirements of each assignment.
          </p>

          <dl className="mt-10 border-t border-stone">
            {companyDetails.map(({ label, value }) => (
              <div
                key={label}
                className="grid grid-cols-1 gap-1 border-b border-stone py-4 sm:grid-cols-3 sm:gap-6"
              >
                <dt className="text-[13px] font-medium uppercase tracking-[0.12em] text-muted">
                  {label}
                </dt>
                <dd className="text-[15px] font-medium text-evergreen sm:col-span-2">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 text-[14px] font-medium text-brass-ink transition-colors hover:text-evergreen"
          >
            Read the company profile
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </section>
  )
}
