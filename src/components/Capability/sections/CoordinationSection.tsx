import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Label } from '../../ui/Button';
import { COORDINATION_STEPS } from '../../../data/capabilities-data';

const primaryLink =
  'group inline-flex items-center justify-center gap-2 rounded-[6px] bg-evergreen px-6 py-3.5 text-[14px] font-medium text-ivory transition-colors duration-200 hover:bg-evergreen/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-evergreen'

const outlineLink =
  'inline-flex items-center justify-center rounded-[6px] border border-stone px-6 py-3.5 text-[14px] font-medium text-evergreen transition-colors duration-200 hover:bg-stone/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-evergreen'

export function CoordinationSection() {
  return (
    <section className="mx-auto max-w-300 px-5 py-20 sm:px-8 md:py-28">
      <Label>How an assignment runs</Label>
      <h2 className="mt-6 max-w-160 font-display text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-evergreen sm:text-[38px]">
        Coordinated from requirement to handover.
      </h2>

      <ol className="mt-14 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-5">
        {COORDINATION_STEPS.map((step, index) => (
          <li
            key={step.title}
            className="relative border-t border-stone pb-8 pt-6"
          >
            <span
              className="absolute -top-1.25 left-0 h-2.25 w-2.25 rounded-full bg-brass"
              aria-hidden="true"
            />
            <p className="font-display text-[13px] font-semibold text-brass-ink">
              {String(index + 1).padStart(2, '0')}
            </p>
            <h3 className="mt-2 font-display text-[18px] font-semibold text-evergreen">
              {step.title}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">
              {step.body}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/contact" className={primaryLink}>
          Discuss a Project
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
            strokeWidth={1.75}
          />
        </Link>
        <Link href="/services" className={outlineLink}>
          View services
        </Link>
      </div>
    </section>
  );
};
