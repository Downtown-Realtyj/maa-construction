import Image from 'next/image'
import { CAPABILITY_FIELDS } from '../../../data/capabilities-data';

export function FieldsOfWorkSection() {
  return (
    <section className="border-t border-stone bg-paper">
      <div className="mx-auto max-w-300 px-5 py-20 sm:px-8 md:py-28">
        {CAPABILITY_FIELDS.map((field, index) => {
          const reversed = index % 2 === 1

          return (
            <article
              key={field.title}
              className={`grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8 ${
                index > 0 ? 'mt-20 border-t border-stone pt-20' : ''
              }`}
            >
              <figure
                className={`lg:col-span-7 ${
                  reversed ? 'lg:col-start-6' : 'lg:col-start-1'
                }`}
              >
                <Image
                  src={field.image}
                  alt={field.imageAlt}
                  width={1200}
                  height={800}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="aspect-3/2 w-full rounded-md object-cover"
                />
                <figcaption className="mt-3 text-[12px] text-muted">
                  Illustrative photograph — not a Maa Construction project.
                </figcaption>
              </figure>

              <div
                className={`flex flex-col justify-center lg:col-span-4 ${
                  reversed ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-9'
                }`}
              >
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brass-ink">
                  {field.group}
                </p>
                <h2 className="mt-4 font-display text-[26px] font-semibold leading-[1.2] text-evergreen sm:text-[30px]">
                  {field.title}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  {field.body}
                </p>

                <ul className="mt-6 space-y-2 border-t border-stone pt-5 text-[14px] text-graphite">
                  {field.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
