import { Label } from './ui/Button';
import { STRENGTHS } from '../data/home-data';

export function WhyChooseSection() {
  return (
    <section className="bg-paper">
      <div className="mx-auto grid max-w-300 grid-cols-1 gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Label>Why Maa Construction</Label>
          <h2 className="mt-6 font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-evergreen sm:text-[40px]">
            Practical strengths, plainly stated.
          </h2>
        </div>

        <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {STRENGTHS.map((strength) => (
            <li key={strength.title} className="border-t border-stone py-6">
              <h3 className="font-display text-[17px] font-semibold text-evergreen">
                {strength.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                {strength.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
