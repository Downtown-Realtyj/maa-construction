import Image from 'next/image';

import { Label } from '../../ui/Button';
import { CONTACT } from '../../../data/content';
import { PROPRIETOR_PHOTO } from '../../../data/about-data';

export function ProprietorSection() {
  return (
    <section className="border-y border-stone bg-paper">
      <div className="mx-auto grid max-w-300 grid-cols-1 gap-10 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <figure className="mb-10 w-full max-w-70">
            {PROPRIETOR_PHOTO ? (
              <Image
                src={PROPRIETOR_PHOTO}
                alt={`${CONTACT.proprietor}, Proprietor of Maa Construction`}
                width={560}
                height={700}
                sizes="(max-width: 640px) 80vw, 280px"
                className="aspect-4/5 w-full rounded-md object-cover object-top"
              />
            ) : (
              <div className="flex aspect-4/5 w-full flex-col items-center justify-center gap-3 rounded-md border border-dashed border-stone bg-ivory text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-evergreen font-display text-[22px] font-semibold text-ivory">
                  DK
                </span>
                <span className="px-6 text-[12px] text-muted">
                  Proprietor portrait — photo to be supplied
                </span>
              </div>
            )}
          </figure>

          <Label>Proprietor</Label>
          <p className="mt-6 font-display text-[30px] font-semibold tracking-[-0.02em] text-evergreen sm:text-[36px]">
            {CONTACT.proprietor}
          </p>
          <p className="mt-2 text-[15px] text-muted">
            Founder and Proprietor, Maa Construction
          </p>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <p className="border-l border-brass pl-6 font-display text-[22px] font-medium leading-[1.45] text-evergreen sm:text-[26px]">
            Dhananjay Kumar founded Maa Construction in 2006 and leads the firm
            as its proprietor.
          </p>
          <p className="mt-8 text-[16px] leading-relaxed text-muted">
            He oversees client engagement, resource planning and the
            coordination of work across sites, and is the firm&apos;s point of
            contact for new project enquiries.
          </p>
        </div>
      </div>
    </section>
  );
};
