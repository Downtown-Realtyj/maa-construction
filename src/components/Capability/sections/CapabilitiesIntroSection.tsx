import Image from 'next/image';
import { Label } from '../../ui/Button';
import { IMAGES } from '../../../data/content';

export function CapabilitiesIntroSection() {
  return (
    <section className="bg-evergreen text-ivory">
      <div className="mx-auto grid max-w-300 grid-cols-1 gap-10 px-5 pb-16 pt-14 sm:px-8 md:pt-20 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Label tone="light">Infrastructure Capabilities</Label>
          <h1 className="mt-6 font-display text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[54px] lg:text-[60px]">
            From foundation to feeder line.
          </h1>
        </div>

        <p className="self-end text-[17px] leading-relaxed text-ivory/75 lg:col-span-4 lg:col-start-9">
          The range of infrastructure Maa Construction works across, and how
          civil, electrical and workforce scope can come together on one
          assignment.
        </p>
      </div>

      <figure className="mx-auto max-w-300 px-5 pb-16 sm:px-8 md:pb-20">
        <Image
          src={IMAGES.bridge}
          alt="Illustrative photograph of a river bridge under construction"
          width={1600}
          height={700}
          priority
          sizes="(min-width: 1280px) 1200px, 100vw"
          draggable={false}
          className="aspect-video w-full rounded-md object-cover sm:aspect-21/8"
        />
        <figcaption className="mt-3 text-[12px] text-ivory/50">
          Illustrative photograph
        </figcaption>
      </figure>
    </section>
  )
}
