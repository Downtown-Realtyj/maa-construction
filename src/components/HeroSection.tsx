import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { Label } from './ui/Button';
import { IMAGES } from '../data/content';

const primaryLink =
  'inline-flex items-center justify-center gap-2 rounded-[6px] bg-evergreen px-6 py-3.5 text-[14px] font-medium text-ivory transition-colors duration-200 hover:bg-evergreen/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-evergreen'

const outlineLink =
  'inline-flex items-center justify-center rounded-[6px] border border-stone px-6 py-3.5 text-[14px] font-medium text-evergreen transition-colors duration-200 hover:bg-stone/20'

export function HeroSection() {
  return (
    <section className="mx-auto grid max-w-300 grid-cols-1 gap-10 px-5 pb-16 pt-12 sm:px-8 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
      <div className="flex flex-col justify-center lg:col-span-6 lg:pr-6">
        <Label>Civil · Power · Infrastructure · Workforce</Label>

        <h1 className="mt-7 font-display text-[44px] font-semibold leading-[1.02] tracking-[-0.03em] text-evergreen sm:text-[60px] lg:text-[72px]">
          Infrastructure built with purpose.
        </h1>

        <p className="mt-7 max-w-125 text-[17px] leading-relaxed text-muted sm:text-[18px]">
          Maa Construction delivers construction and infrastructure services
          across civil engineering, roads, power and electrical infrastructure,
          and workforce supply.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/capabilities" className={`${primaryLink} group`}>
            Explore Our Capabilities
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
              strokeWidth={1.75}
            />
          </Link>

          <Link href="/contact" className={outlineLink}>
            Discuss a Project
          </Link>
        </div>

        <dl className="mt-14 grid max-w-125 grid-cols-3 border-t border-stone pt-6 text-[13px]">
          <div>
            <dt className="text-muted">Established</dt>
            <dd className="mt-1 font-display text-[18px] font-semibold text-evergreen">
              2006
            </dd>
          </div>
          <div>
            <dt className="text-muted">Based in</dt>
            <dd className="mt-1 font-display text-[18px] font-semibold text-evergreen">
              Patna
            </dd>
          </div>
        </dl>
      </div>

      <figure className="relative lg:col-span-6">
        <Image
          src={IMAGES.transmission}
          alt="High-voltage transmission towers crossing farmland in morning haze"
          width={928}
          height={1152}
          className="aspect-4/3 w-full rounded-md object-cover sm:aspect-16/11 lg:aspect-4/5"
        />
        <figcaption className="mt-3 text-[12px] text-muted">
          Illustrative photograph — transmission infrastructure, eastern India.
        </figcaption>
      </figure>
    </section>
  )
}
