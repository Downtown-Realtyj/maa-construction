import { Label } from '../../ui/Button';
import { APPROACH } from '../../../data/about-data';

export function ApproachSection() {
  return (
    <section className="mx-auto max-w-300 px-5 py-20 sm:px-8 md:py-28">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Label>Philosophy &amp; approach</Label>
          <h2 className="mt-6 font-display text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-evergreen sm:text-[36px]">
            How the firm approaches work.
          </h2>
        </div>
      </div>

      <ol className="mt-12 grid grid-cols-1 gap-x-8 md:grid-cols-3">
        {APPROACH.map((step, index) => (
          <li key={step.title} className="border-t border-evergreen py-7">
            <span className="font-display text-[13px] font-semibold text-brass-ink">
              Step {index + 1}
            </span>
            <h3 className="mt-3 font-display text-[20px] font-semibold text-evergreen">
              {step.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
