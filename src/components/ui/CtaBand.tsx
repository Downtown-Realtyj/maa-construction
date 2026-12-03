import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { base} from './Button';

export function CtaBand({
  heading = "Let's build what comes next.",
  body = 'Have an infrastructure, construction, electrical or manpower requirement? Connect with Maa Construction to discuss your project.',
}: {
  heading?: string
  body?: string
  onContact?: () => void
}) {
  return (
    <section className="bg-evergreen text-ivory">
      <div className="mx-auto grid max-w-300 grid-cols-1 gap-10 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-28">
        <div className="md:col-span-7">
          <span className="block h-px w-12 bg-brass" />
          <h2 className="mt-8 font-display text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[48px] lg:text-[56px]">{heading}</h2>
        </div>
        <div className="flex flex-col justify-end md:col-span-5">
          <p className="text-[16px] leading-relaxed text-ivory/75 sm:text-[17px]">{body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/contact" className={base + ' h-12 rounded-md bg-brass px-6 text-[15px] text-evergreen hover:bg-[#c7a96d]'}>
              Get in Touch
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};