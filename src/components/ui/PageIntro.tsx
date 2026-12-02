import Image from 'next/image';
import { Label } from './Button';

export function PageIntro({
  label,
  title,
  lead,
  image,
  imageAlt = '',
}: {
  label: string
  title: string
  lead: string
  image?: string
  imageAlt?: string
}) {
  return (
    <section>
      <div className="mx-auto grid max-w-300 grid-cols-1 gap-8 px-5 pb-14 pt-14 sm:px-8 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Label>{label}</Label>
          <h1 className="mt-6 font-display text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-evergreen sm:text-[54px] lg:text-[60px]">
            {title}
          </h1>
        </div>
        <p className="self-end text-[17px] leading-relaxed text-muted lg:col-span-4">{lead}</p>
      </div>
      {image && (
        <figure className="mx-auto max-w-300 px-5 sm:px-8">
            <Image 
                src={image} 
                alt={imageAlt}
                width={1376}
                height={768}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="aspect-video w-full rounded-md object-cover sm:aspect-21/8" 
                draggable={false} 
            />
            <figcaption className="mt-3 text-[12px] text-muted">Illustrative photograph</figcaption>
        </figure>
      )}
    </section>
  );
};