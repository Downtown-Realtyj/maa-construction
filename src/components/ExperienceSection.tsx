import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';

import { Label } from '../components/ui/Button';
import { REGISTRATIONS } from '../data/content';

interface ExperienceSectionProps {
  registrationsVerified?: boolean
  referenceApproved?: boolean
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="font-medium text-evergreen">{value}</dd>
    </div>
  );
};

export function ExperienceSection({
  registrationsVerified = false,
  referenceApproved = false,
}: ExperienceSectionProps) {
  return (
    <section className="border-t border-stone">
      <div className="mx-auto max-w-300 px-5 py-20 sm:px-8 md:py-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Label>Registrations & experience</Label>
            <h2 className="mt-6 font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-evergreen sm:text-[42px]">
              Experience built on coordination and execution.
            </h2>
          </div>

          <p className="self-end text-[16px] leading-relaxed text-muted lg:col-span-5 lg:col-start-8">
            Maa Construction&apos;s company profile lists contractor registration
            with the agencies below. Details are published here only once their
            current validity and exact nomenclature have been confirmed.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">
              Contractor registrations
            </h3>

            <ul className="mt-4 border-t border-stone">
              {REGISTRATIONS.map((registration) => (
                <li
                  key={registration.code}
                  className="grid grid-cols-[88px_1fr] items-baseline gap-x-4 gap-y-1 border-b border-stone py-5 sm:grid-cols-[110px_1fr_auto]"
                >
                  <span className="font-display text-[16px] font-bold text-evergreen">
                    {registration.code}
                  </span>
                  <span className="text-[15px] text-graphite">
                    {registration.name}
                  </span>
                  <span
                    className={`col-start-2 text-[12px] font-medium sm:col-start-3 ${
                      registrationsVerified ? 'text-evergreen' : 'text-muted'
                    }`}
                  >
                    {registrationsVerified
                      ? 'Registered'
                      : 'Verification pending'}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <article className="flex flex-col rounded-md border border-stone bg-paper p-7 sm:p-8 lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">
                Documented work reference
              </h3>
              <FileText
                className="h-5 w-5 shrink-0 text-brass-ink"
                strokeWidth={1.5}
              />
            </div>

            <p className="mt-5 font-display text-[22px] font-semibold leading-snug text-evergreen">
              Manpower supply to multiple sites
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">
              A manpower-supply assignment for a private infrastructure company
              — not a government civil-construction project.
            </p>

            <dl className="mt-6 space-y-3 border-t border-stone pt-5 text-[14px]">
              <DetailRow
                label="Client"
                value={
                  referenceApproved
                    ? 'IMsecure Infra Solutions Pvt. Ltd.'
                    : 'Private infrastructure company'
                }
              />
              <DetailRow label="Scope" value="Skilled and unskilled manpower" />
              <DetailRow label="Work period" value="May 2023 – May 2024" />
              {referenceApproved && (
                <DetailRow label="Contract value" value="₹2,75,34,780" />
              )}
            </dl>

            <Link
              href="/experience"
              className="mt-auto inline-flex items-center justify-start gap-2 pt-8 text-[14px] font-medium text-brass-ink transition-colors hover:text-evergreen"
            >
              View registrations & experience
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
};
